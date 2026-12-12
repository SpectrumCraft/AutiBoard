/* =====================================================================
   AutiBoard Worker — static assets plus a small API under /api/*.
   Sign-in is Cloudflare Access (email code). Every /api request must
   carry a valid Access JWT; the email in it is the person's identity.
   Roles: owner (one per family), parent, caregiver. Caregivers run
   practice; parents also manage the child's data; the owner manages people.
   With ADMIN_EMAILS set, a new family needs an invite from an admin.
   Data: D1 (binding DB) and R2 (binding PHOTOS), both EU jurisdiction.
   ===================================================================== */

const CONSENT_VERSION = "2026-12";           // bump when privacy.html changes in a way parents must re-accept
const MAX_PHOTO = 5 * 1024 * 1024;
const MAX_VALUE = 256 * 1024;                // one progress key
const MAX_PHOTOS = 200;                      // per family
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
// localStorage keys that are saved to the account (rc.voice.* stays per device: voices differ by device)
const SYNC_KEY = /^(rc\.(?!voice\.|unlocked)[\w.-]+|ft\.[\w.-]+|nv\.[\w.-]+|sing\.[\w.-]+|rooms\.[\w.-]+|shapes\.[\w.-]+|isee\.[\w.-]+|count\.[\w.-]+|story\.[\w.-]+|ld_[\w]+)$/;
const HEALTH_KEY = /^ld_/;                   // Skill Mapper scores: health data, needs explicit consent
const ROLES = ["parent", "caregiver"];       // roles the owner can give
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    try {
      return await api(req, env, url);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: "server error" }, 500);
    }
  },
};

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const fail = (status, msg) => { throw new HttpError(status, msg); };
const now = () => Date.now();
const id = () => crypto.randomUUID();
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store" },
  });
}

/* ---------------- routing ---------------- */
async function api(req, env, url) {
  const email = await identify(req, env);
  const m = req.method;
  const p = url.pathname.replace(/\/+$/, "");
  // reached after the Access sign-in page: go back to the page the parent was on (same site only)
  if (p === "/api/login" && m === "GET") {
    let next = new URL(url.searchParams.get("next") || "/", url);
    if (next.origin !== url.origin) next = new URL("/", url);
    return Response.redirect(next.href, 302);
  }
  const ctx = await load(env, email);

  if (p === "/api/me" && m === "GET") return json(await meFull(env, ctx));
  if (p === "/api/consent" && m === "POST") return json(await consent(env, ctx, await body(req)));
  if (p === "/api/export" && m === "GET") return exportAll(env, ctx);

  // everything below needs the privacy notice accepted
  if (!ctx.terms) fail(403, "consent required");
  if (p === "/api/family" && m === "POST") return json(await createFamily(env, ctx, await body(req)));
  if (p === "/api/admin/invites") return json(await adminInvites(env, ctx, m, m === "GET" ? null : await body(req)));

  // everything below needs a family
  if (!ctx.family) fail(404, "no family");
  const fam = ctx.family.id;
  if (p === "/api/family" && m === "PATCH") {
    parent(ctx);
    const b = await body(req);
    await env.DB.prepare("UPDATE families SET child_name = ? WHERE id = ?").bind(name(b.childName), fam).run();
    return json(await meFull(env, await load(env, email)));
  }
  if (p === "/api/family" && m === "DELETE") { owner(ctx); await deleteFamily(env, fam); return json({ ok: true }); }
  if (p === "/api/family/members" && m === "POST") return json(await addMember(env, ctx, await body(req)));
  if (p.startsWith("/api/family/members/") && m === "PATCH") {
    owner(ctx);
    return json(await editMember(env, ctx, decodeURIComponent(p.slice(20)).toLowerCase(), await body(req)));
  }
  if (p.startsWith("/api/family/members/") && m === "DELETE") {
    const who = decodeURIComponent(p.slice(20)).toLowerCase();
    if (who !== email) owner(ctx);
    if (who === email && ctx.role === "owner") fail(400, "the owner cannot leave; delete the family instead");
    await env.DB.prepare("DELETE FROM members WHERE email = ? AND family_id = ?").bind(who, fam).run();
    return json({ ok: true });
  }
  if (p === "/api/profile" && m === "GET") {
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM photos WHERE family_id = ?").bind(fam).first("n");
    return json({ child: { name: ctx.family.child_name }, packs: n ? { vocab: "/api/vocab" } : {} });
  }
  if (p === "/api/vocab" && m === "GET") return json(await vocabPack(env, fam));
  if (p === "/api/progress" && m === "GET") return json(await getProgress(env, ctx));
  if (p === "/api/progress" && m === "PUT") return json(await putProgress(env, ctx, await body(req)));
  if (p === "/api/photos" && m === "GET") return json(await listPhotos(env, fam));
  if (p === "/api/photos" && m === "POST") { parent(ctx); return json(await addPhoto(env, fam, req)); }
  const ph = p.match(/^\/api\/photos\/([\w-]{8,64})$/);
  if (ph && m === "GET") return getPhoto(env, fam, ph[1]);
  if (ph && m === "PATCH") { parent(ctx); return json(await editPhoto(env, fam, ph[1], await body(req))); }
  if (ph && m === "DELETE") {
    parent(ctx);
    const r = await env.DB.prepare("DELETE FROM photos WHERE id = ? AND family_id = ?").bind(ph[1], fam).run();
    if (r.meta.changes) await env.PHOTOS.delete("photos/" + ph[1]);
    return json({ ok: true });
  }
  fail(404, "not found");
}

async function body(req) {
  try { return await req.json(); } catch { fail(400, "bad json"); }
}
function name(v) {
  const s = String(v ?? "").trim();
  if (!s || s.length > 40) fail(400, "child's name: 1 to 40 characters");
  return s;
}
function owner(ctx) { if (ctx.role !== "owner") fail(403, "only the family owner can do this"); }
function parent(ctx) { if (ctx.role !== "owner" && ctx.role !== "parent") fail(403, "only parents can do this"); }
const admins = (env) => String(env.ADMIN_EMAILS || "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
function email(v) {
  const e = String(v || "").trim().toLowerCase();
  if (!EMAIL.test(e) || e.length > 200) fail(400, "not an email address");
  return e;
}

/* ---------------- who is asking ---------------- */
async function identify(req, env) {
  // local development only: `wrangler dev` with .dev.vars setting DEV_EMAIL and an empty ACCESS_AUD.
  // Production always has ACCESS_AUD set, so this never applies there.
  if (env.DEV_EMAIL && !env.ACCESS_AUD) return env.DEV_EMAIL.toLowerCase();
  if (!env.ACCESS_TEAM || !env.ACCESS_AUD) fail(500, "Access is not configured");
  const token = req.headers.get("cf-access-jwt-assertion");
  if (!token) fail(401, "sign in required");
  const claims = await verifyJwt(token, env);
  if (!claims.email) fail(401, "no email in token");
  return String(claims.email).toLowerCase();
}

let jwks = null, jwksAt = 0;
async function keys(team) {
  if (!jwks || now() - jwksAt > 3600e3) {
    const r = await fetch(`https://${team}/cdn-cgi/access/certs`);
    if (!r.ok) fail(503, "cannot load Access keys");
    jwks = (await r.json()).keys; jwksAt = now();
  }
  return jwks;
}
const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function verifyJwt(token, env) {
  const [h, p, s] = token.split(".");
  if (!s) fail(401, "bad token");
  const head = JSON.parse(new TextDecoder().decode(b64url(h)));
  if (head.alg !== "RS256") fail(401, "bad token");
  let jwk = (await keys(env.ACCESS_TEAM)).find((k) => k.kid === head.kid);
  if (!jwk) { jwks = null; jwk = (await keys(env.ACCESS_TEAM)).find((k) => k.kid === head.kid); }   // keys rotated
  if (!jwk) fail(401, "unknown key");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(s), new TextEncoder().encode(h + "." + p));
  if (!ok) fail(401, "bad signature");
  const c = JSON.parse(new TextDecoder().decode(b64url(p)));
  const aud = Array.isArray(c.aud) ? c.aud : [c.aud];
  if (!aud.includes(env.ACCESS_AUD)) fail(401, "wrong audience");
  if (c.iss !== `https://${env.ACCESS_TEAM}`) fail(401, "wrong issuer");
  if (!c.exp || c.exp * 1000 < now()) fail(401, "token expired");
  return c;
}

/* ---------------- account state ---------------- */
async function load(env, email) {
  const [mem, cons] = await env.DB.batch([
    env.DB.prepare("SELECT m.role, m.can_see_progress, f.id, f.child_name FROM members m JOIN families f ON f.id = m.family_id WHERE m.email = ?").bind(email),
    env.DB.prepare("SELECT kind, version, granted FROM consents WHERE email = ? ORDER BY at DESC, id DESC").bind(email),
  ]);
  const latest = {};
  for (const c of cons.results) if (!(c.kind in latest)) latest[c.kind] = c;
  const row = mem.results[0];
  const isParent = !!row && row.role !== "caregiver";
  const health = isParent && !!(latest.health && latest.health.granted);
  // a caregiver sees health data only if the owner allows it and a parent has given health consent
  let seeHealth = health;
  if (row && !isParent && row.can_see_progress) seeHealth = await parentHealthConsent(env, row.id);
  return {
    email,
    role: row ? row.role : null,
    family: row ? { id: row.id, child_name: row.child_name } : null,
    terms: !!(latest.terms && latest.terms.granted && latest.terms.version === CONSENT_VERSION),
    health,          // may save health data (a parent who gave health consent)
    seeHealth,       // may read it
  };
}
async function parentHealthConsent(env, fam) {
  const r = await env.DB.prepare(
    "SELECT (SELECT granted FROM consents c WHERE c.email = m.email AND c.kind = 'health' ORDER BY at DESC, id DESC LIMIT 1) AS g " +
    "FROM members m WHERE m.family_id = ? AND m.role IN ('owner', 'parent')").bind(fam).all();
  return r.results.some((x) => x.g === 1);
}

async function consent(env, ctx, b) {
  const kind = b.kind;
  if (kind !== "terms" && kind !== "health") fail(400, "kind must be terms or health");
  if (kind === "health" && ctx.role === "caregiver") fail(403, "health consent is given by a parent");
  const granted = b.granted ? 1 : 0;
  const stmts = [env.DB.prepare("INSERT INTO consents (email, kind, version, granted, at) VALUES (?, ?, ?, ?, ?)")
    .bind(ctx.email, kind, CONSENT_VERSION, granted, now())];
  // withdrawing health consent deletes the saved Skill Mapper scores from the server
  if (kind === "health" && !granted && ctx.family)
    stmts.push(env.DB.prepare("DELETE FROM progress WHERE family_id = ? AND key LIKE 'ld\\_%' ESCAPE '\\'").bind(ctx.family.id));
  await env.DB.batch(stmts);
  return meFull(env, await load(env, ctx.email));
}

async function mayCreateFamily(env, ctx) {
  const a = admins(env);
  if (!a.length || a.includes(ctx.email)) return true;     // no admin set: anyone who gets past Access may start a family
  return !!(await env.DB.prepare("SELECT 1 AS ok FROM signup_invites WHERE email = ? AND used_at IS NULL").bind(ctx.email).first("ok"));
}
async function createFamily(env, ctx, b) {
  if (ctx.family) fail(409, "you already have a family");
  if (!(await mayCreateFamily(env, ctx))) fail(403, "a new family needs an invitation");
  const fam = id(), t = now();
  await env.DB.batch([
    env.DB.prepare("INSERT INTO families (id, child_name, created_at) VALUES (?, ?, ?)").bind(fam, name(b.childName), t),
    env.DB.prepare("INSERT INTO members (email, family_id, role, added_at) VALUES (?, ?, 'owner', ?)").bind(ctx.email, fam, t),
    env.DB.prepare("UPDATE signup_invites SET used_at = ? WHERE email = ?").bind(t, ctx.email),
  ]);
  return meFull(env, await load(env, ctx.email));
}

async function addMember(env, ctx, b) {
  owner(ctx);
  const e = email(b.email);
  const role = b.role === undefined ? "parent" : b.role;
  if (!ROLES.includes(role)) fail(400, "role must be parent or caregiver");
  const taken = await env.DB.prepare("SELECT family_id FROM members WHERE email = ?").bind(e).first("family_id");
  if (taken) fail(409, taken === ctx.family.id ? "already in your family" : "this email is in another family");
  await env.DB.prepare("INSERT INTO members (email, family_id, role, can_see_progress, added_at) VALUES (?, ?, ?, ?, ?)")
    .bind(e, ctx.family.id, role, role === "caregiver" && b.canSeeProgress ? 1 : 0, now()).run();
  return meFull(env, ctx);
}
// owner changes someone's role, or whether a caregiver may see progress
async function editMember(env, ctx, who, b) {
  const cur = await env.DB.prepare("SELECT role, can_see_progress FROM members WHERE email = ? AND family_id = ?").bind(who, ctx.family.id).first();
  if (!cur) fail(404, "not in your family");
  if (cur.role === "owner") fail(400, "the owner's role cannot change");
  const role = b.role === undefined ? cur.role : b.role;
  if (!ROLES.includes(role)) fail(400, "role must be parent or caregiver");
  const see = role === "caregiver" ? (b.canSeeProgress === undefined ? cur.can_see_progress : b.canSeeProgress ? 1 : 0) : 0;
  await env.DB.prepare("UPDATE members SET role = ?, can_see_progress = ? WHERE email = ? AND family_id = ?").bind(role, see, who, ctx.family.id).run();
  return meFull(env, ctx);
}
// site admins (ADMIN_EMAILS) invite people to start a new family
async function adminInvites(env, ctx, m, b) {
  if (!admins(env).includes(ctx.email)) fail(403, "admins only");
  if (m === "POST") {
    await env.DB.prepare("INSERT INTO signup_invites (email, invited_at) VALUES (?, ?) ON CONFLICT (email) DO NOTHING").bind(email(b.email), now()).run();
  } else if (m === "DELETE") {
    await env.DB.prepare("DELETE FROM signup_invites WHERE email = ? AND used_at IS NULL").bind(email(b.email)).run();
  } else if (m !== "GET") fail(405, "method not allowed");
  return (await env.DB.prepare("SELECT email, invited_at, used_at FROM signup_invites ORDER BY invited_at DESC").all()).results;
}

async function deleteFamily(env, fam) {
  const ph = await env.DB.prepare("SELECT id FROM photos WHERE family_id = ?").bind(fam).all();
  const ids = ph.results.map((r) => "photos/" + r.id);
  for (let i = 0; i < ids.length; i += 1000) await env.PHOTOS.delete(ids.slice(i, i + 1000));
  const emails = (await env.DB.prepare("SELECT email FROM members WHERE family_id = ?").bind(fam).all()).results.map((r) => r.email);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM photos WHERE family_id = ?").bind(fam),
    env.DB.prepare("DELETE FROM progress WHERE family_id = ?").bind(fam),
    env.DB.prepare("DELETE FROM members WHERE family_id = ?").bind(fam),
    env.DB.prepare("DELETE FROM families WHERE id = ?").bind(fam),
    // consent history is kept only as long as the account: erase it too
    ...emails.map((e) => env.DB.prepare("DELETE FROM consents WHERE email = ?").bind(e)),
  ]);
}

/* ---------------- progress ---------------- */
async function getProgress(env, ctx) {
  const r = await env.DB.prepare("SELECT key, value, updated_at FROM progress WHERE family_id = ?").bind(ctx.family.id).all();
  const out = {};
  for (const row of r.results) {
    if (HEALTH_KEY.test(row.key) && !ctx.seeHealth) continue;
    out[row.key] = { value: JSON.parse(row.value), at: row.updated_at };
  }
  return out;
}
// body: { "<key>": <value or null to delete>, … }
async function putProgress(env, ctx, b) {
  if (!b || typeof b !== "object" || Array.isArray(b)) fail(400, "expected an object");
  const keys = Object.keys(b);
  if (keys.length > 100) fail(400, "too many keys");
  const t = now(), stmts = [], skipped = [];
  for (const k of keys) {
    if (!SYNC_KEY.test(k) || k.length > 100 || (HEALTH_KEY.test(k) && !ctx.health)) { skipped.push(k); continue; }
    if (b[k] === null) { stmts.push(env.DB.prepare("DELETE FROM progress WHERE family_id = ? AND key = ?").bind(ctx.family.id, k)); continue; }
    const v = JSON.stringify(b[k]);
    if (v.length > MAX_VALUE) { skipped.push(k); continue; }
    stmts.push(env.DB.prepare(
      "INSERT INTO progress (family_id, key, value, updated_at, updated_by) VALUES (?, ?, ?, ?, ?) " +
      "ON CONFLICT (family_id, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at, updated_by = excluded.updated_by"
    ).bind(ctx.family.id, k, v, t, ctx.email));
  }
  if (stmts.length) await env.DB.batch(stmts);
  return { ok: true, at: t, skipped };
}

/* ---------------- photos ---------------- */
async function listPhotos(env, fam) {
  const r = await env.DB.prepare("SELECT id, word_en, word_no, emoji, sort FROM photos WHERE family_id = ? ORDER BY sort, created_at").bind(fam).all();
  return r.results.map((x) => ({ ...x, url: "/api/photos/" + x.id }));
}
async function addPhoto(env, fam, req) {
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM photos WHERE family_id = ?").bind(fam).first("n");
  if (n >= MAX_PHOTOS) fail(400, "photo limit reached");
  let form; try { form = await req.formData(); } catch { fail(400, "expected a form"); }
  const file = form.get("file");
  if (!file || typeof file === "string") fail(400, "no file");
  if (!PHOTO_TYPES.includes(file.type)) fail(400, "photo must be JPEG, PNG or WebP");
  if (file.size > MAX_PHOTO) fail(400, "photo is larger than 5 MB");
  const pid = id();
  await env.PHOTOS.put("photos/" + pid, file.stream(), { httpMetadata: { contentType: file.type } });
  await env.DB.prepare("INSERT INTO photos (id, family_id, word_en, word_no, emoji, sort, content_type, bytes, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(pid, fam, word(form.get("word_en")), word(form.get("word_no")), word(form.get("emoji")).slice(0, 8), n, file.type, file.size, now()).run();
  return { id: pid, url: "/api/photos/" + pid };
}
function word(v) { return String(v ?? "").trim().slice(0, 40); }
async function editPhoto(env, fam, pid, b) {
  await env.DB.prepare("UPDATE photos SET word_en = ?, word_no = ? WHERE id = ? AND family_id = ?").bind(word(b.word_en), word(b.word_no), pid, fam).run();
  return { ok: true };
}
async function getPhoto(env, fam, pid) {
  const ok = await env.DB.prepare("SELECT 1 AS ok FROM photos WHERE id = ? AND family_id = ?").bind(pid, fam).first("ok");
  if (!ok) fail(404, "not found");
  const obj = await env.PHOTOS.get("photos/" + pid);
  if (!obj) fail(404, "not found");
  return new Response(obj.body, {
    headers: { "content-type": obj.httpMetadata?.contentType || "image/jpeg", "cache-control": "private, max-age=604800, immutable" },
  });
}
// the family's photos as a vocab pack (see data.js addPack): one "Family" category before "rooms"
async function vocabPack(env, fam) {
  const ph = await listPhotos(env, fam);
  const words = ph.map((x) => (x.word_en || x.word_no)
    ? { id: x.id, word: { en: x.word_en || x.word_no, no: x.word_no || x.word_en }, img: x.url, emoji: x.emoji || "🙂" }
    : { id: x.id, word: "", photo: true, img: x.url, emoji: "📷" });
  if (!words.length) return { items: [] };
  const nw = words.filter((w) => !w.photo).length, np = words.length;
  return {
    before: "rooms",
    items: [{
      id: "family",
      title: { en: "Family", no: "Familie" },
      countLabel: { en: `${nw} words · ${np} photos`, no: `${nw} ord · ${np} bilder` },
      cover: (ph.find((x) => !x.word_en && !x.word_no) || ph[0]).url,
      words,
    }],
  };
}

/* ---------------- me / export ---------------- */
async function meFull(env, ctx) {
  let members = [];
  if (ctx.family) members = (await env.DB.prepare("SELECT email, role, can_see_progress FROM members WHERE family_id = ? ORDER BY added_at").bind(ctx.family.id).all())
    .results.map((x) => ({ email: x.email, role: x.role, canSeeProgress: x.role === "caregiver" ? !!x.can_see_progress : true }));
  const isParent = ctx.role === "owner" || ctx.role === "parent";
  return {
    email: ctx.email,
    role: ctx.role,
    family: ctx.family ? { id: ctx.family.id, childName: ctx.family.child_name, members } : null,
    consent: { version: CONSENT_VERSION, terms: ctx.terms, health: ctx.health },
    // what this person may do; the app shows or hides grown-up features from this
    can: {
      createFamily: !ctx.family && ctx.terms ? await mayCreateFamily(env, ctx) : false,
      seeProgress: !!ctx.seeHealth,
      editChild: isParent,
      managePeople: ctx.role === "owner",
      admin: admins(env).includes(ctx.email),
    },
  };
}

// GDPR access + portability: everything we hold about this parent and their family, as JSON
async function exportAll(env, ctx) {
  const out = { exportedAt: new Date().toISOString(), account: await meFull(env, ctx) };
  out.consentHistory = (await env.DB.prepare("SELECT kind, version, granted, at FROM consents WHERE email = ? ORDER BY at").bind(ctx.email).all()).results;
  if (ctx.family) {
    out.progress = await getProgress(env, ctx);
    out.photos = await listPhotos(env, ctx.family.id);
  }
  return new Response(JSON.stringify(out, null, 2), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store",
      "content-disposition": 'attachment; filename="autiboard-data.json"' },
  });
}
