/* =====================================================================
   Weekly planner helper: a short chat with Claude that suggests a week.
   POST /api/planner-chat { messages: [{role, text}], week, lang }
   → { reply, plan }   plan is null or { days: [[{name, time, icon}] x7] }
   The parent always reviews a suggested plan before it replaces theirs.
   Sent to Claude: only the chat and the current planner (activity names,
   times, pictures). No child name, email or family data.
   Needs the secret ANTHROPIC_API_KEY (wrangler secret put ANTHROPIC_API_KEY).
   ===================================================================== */
import Anthropic from "@anthropic-ai/sdk";

// must match WEEK_ICONS in reading-site/modes.js
const ICONS = ["img:school", "img:home", "🍳", "🥣", "🍎", "🥪", "🍝", "🪥", "👕", "🚽", "🛁", "🏫", "🚌", "🚗", "🛒", "🛝", "⚽", "🏊", "🎨", "🧩", "📚", "🎵", "📺", "🧸", "🩺", "👵", "🐶", "🌳", "😌", "🌙"];
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const ROWS = 5, MAX_TURNS = 20, MAX_TEXT = 2000;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

const item = {
  type: "object",
  properties: {
    name: { type: "string", description: "Short activity name a child can read, 1-3 words, max 40 characters" },
    time: { type: "string", description: "Start time as HH:MM (24 h), or an empty string when no time fits" },
    icon: { type: "string", enum: ICONS, description: "Picture. img:school = school, img:home = at home" },
  },
  required: ["name", "time", "icon"],
  additionalProperties: false,
};
const SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string", description: "What you say to the parent: short, warm, plain language" },
    has_plan: { type: "boolean", description: "true only when days holds a full suggested week for the parent to review" },
    days: {
      type: "object",
      properties: Object.fromEntries(DAYS.map((d) => [d, { type: "array", items: item, description: "At most 5 activities, in time order" }])),
      required: DAYS,
      additionalProperties: false,
    },
  },
  required: ["reply", "has_plan", "days"],
  additionalProperties: false,
};

function system(lang) {
  return [
    "You help a parent of an autistic child build a simple, predictable weekly picture planner in the AutiBoard app.",
    "The planner has 7 days (Monday to Sunday). Each day holds at most 5 activities, each with a short name, an optional start time and one picture from a fixed list.",
    "Ask one or two short questions at a time about the child's week (school or kindergarten days, after-school activities, therapy, family visits, meals, bedtime) until you know enough. Don't ask for the child's name or any health details.",
    "When you have enough, or the parent asks, suggest the whole week: set has_plan to true and fill every day. Keep the most important, steady anchors (school, meals, bedtime); calm, predictable routines help. Keep names to 1-3 easy words. Pick the closest picture. Use img:school for school or kindergarten and img:home for days at home.",
    "Use the parent's current planner as the starting point and keep what they already have unless they ask to change it. When you only answer or ask, set has_plan to false and leave every day empty.",
    "In reply, say briefly what you put in the plan and that they can tap 'Use this plan' or ask for changes. Never give medical advice.",
    lang === "no" ? "Write reply and activity names in Norwegian (bokmål)." : "Write reply and activity names in English.",
  ].join("\n");
}

function cleanWeek(week) {
  if (!Array.isArray(week) || week.length !== 7) return null;
  return week.map((day) => (Array.isArray(day) ? day : []).filter((it) => it && String(it.name || "").trim()).slice(0, ROWS).map((it) => ({
    name: String(it.name).trim().slice(0, 40),
    time: TIME.test(it.time) ? it.time : "",
    icon: ICONS.includes(it.icon) ? it.icon : "⭐",
  })));
}

export async function plannerChat(env, b) {
  if (!env.ANTHROPIC_API_KEY) return { status: 503, data: { error: "The planner helper isn't set up yet." } };
  const lang = b.lang === "no" ? "no" : "en";
  const turns = (Array.isArray(b.messages) ? b.messages : []).slice(-MAX_TURNS)
    .filter((t) => t && (t.role === "user" || t.role === "assistant") && typeof t.text === "string" && t.text.trim())
    .map((t) => ({ role: t.role, content: t.text.slice(0, MAX_TEXT) }));
  if (!turns.length || turns[turns.length - 1].role !== "user") return { status: 400, data: { error: "Write a message first." } };
  while (turns[0].role !== "user") turns.shift();
  const week = cleanWeek(b.week);
  if (week) {
    const now = "The parent's current planner:\n" + DAYS.map((d, i) => d + ": " + (week[i].map((it) => (it.time ? it.time + " " : "") + it.name + " [" + it.icon + "]").join(", ") || "(empty)")).join("\n");
    turns[0] = { role: "user", content: now + "\n\n" + turns[0].content };
  }

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  let res;
  try {
    res = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: system(lang),
      messages: turns,
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
    });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return { status: 429, data: { error: "The helper is busy. Try again in a minute." } };
    if (e instanceof Anthropic.AuthenticationError) { console.error("planner-ai: bad ANTHROPIC_API_KEY"); return { status: 503, data: { error: "The planner helper isn't set up yet." } }; }
    if (e instanceof Anthropic.APIError) { console.error("planner-ai", e.status, e.message); return { status: 502, data: { error: "The helper couldn't answer. Try again." } }; }
    throw e;
  }
  if (res.stop_reason === "refusal") return { status: 200, data: { reply: lang === "no" ? "Det kan jeg ikke hjelpe med. Fortell meg gjerne om uka til barnet." : "I can't help with that. Tell me about your child's week instead.", plan: null } };
  const text = res.content.filter((c) => c.type === "text").map((c) => c.text).join("");
  let out;
  try { out = JSON.parse(text); } catch { return { status: 502, data: { error: "The helper couldn't answer. Try again." } }; }
  const plan = out.has_plan && out.days ? { days: cleanWeek(DAYS.map((d) => out.days[d] || [])) } : null;
  return { status: 200, data: { reply: String(out.reply || "").slice(0, 4000), plan } };
}
