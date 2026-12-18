# Accounts setup (Phase 3)

Do these once, in order, **before merging** the accounts pull request. About 20 minutes.
Run the commands on your Mac from the repo folder (`npx wrangler login` first if asked).

## 1. Create the database and photo storage in the EU

```sh
npx wrangler d1 create autiboard --jurisdiction eu
npx wrangler r2 bucket create autiboard-photos --jurisdiction eu
```

Copy the `database_id` the first command prints into `wrangler.jsonc` (replace `PASTE-D1-DATABASE-ID`).

## 2. Turn on sign-in (Cloudflare Access, free up to 50 users)

1. Cloudflare dashboard → **Zero Trust**. If asked, pick a team name and the **Free** plan.
2. **Settings → Authentication → Login methods**: check that **One-time PIN** is there (add it if not).
3. **Access → Applications → Add an application → Self-hosted**.
   - Name: `AutiBoard`. Session duration: **1 month** (so parents rarely sign in again).
   - Public hostname: `auti-board.eriniklabs.com`, path empty.
   - Add a policy: name `Parents`, action **Allow**, include **Emails** → your email and each parent's email.
   - Login method: One-time PIN. Save.
4. Open the new application and copy its **Application Audience (AUD) Tag**.
5. **Settings** (Zero Trust): copy your **team domain** (`<name>.cloudflareaccess.com`).
6. Paste both into `wrangler.jsonc` → `vars` (`ACCESS_AUD`, `ACCESS_TEAM`).

To let a new parent in later: add their email to the `Parents` policy (step 3). Remove it to lock them out.

## 3. Change the deploy command

Workers & Pages → `autiboard` → **Settings → Build** → Deploy command:

```
npx wrangler d1 migrations apply autiboard --remote && npx wrangler deploy
```

## 4. Merge, then fill in the privacy notice

- `reading-site/privacy.html` names the data controller (Sanjeev, sanjeev@eriniklabs.no). Change it there if that changes.
- Merge the pull request. Open the site: you get an email code, then the account page asks for consent and your child's name.

## 5. Move your current family photos into your account

```sh
python3 reading-corner/tools/import_family.py you@example.com
```

Then delete `reading-corner/family-import/` from the repo. Photos for Mummy, Papa, Dadi and the others were never in the repo, so add them on the account page (👤 on the home screen).

## Caregivers and invite-only new families (redesign chunk 2)

The deploy command already applies `migrations/0002_caregivers.sql` (new caregiver role, `signup_invites` table). Then:

1. **Turn on invites for new families.** In `wrangler.jsonc` → `vars`, add `"ADMIN_EMAILS": "you@example.com"` (your own email; several are comma-separated) and merge. The account page then shows you an **Invite new families** box. Without `ADMIN_EMAILS`, anyone who gets past Access can start a family, as before.
2. **Optional: stop adding people in Cloudflare by hand.** In Zero Trust → Access → Applications → AutiBoard → Policies, change the `Parents` policy's include rule from **Emails** to **Everyone** (login method still One-time PIN). Anyone with an email can then get a code, but the Worker only lets in people who are in a family or invited to start one; everyone else sees "Starting a new family needs an invitation". Do this only after step 1, and after the live-site sign-in issue (pages opening without asking for a code) is fixed.
3. Owners invite the other parent or a caregiver on the account page, and choose whether each caregiver can see progress.

## Weekly planner helper (AI chat)

The **Plan with the helper** button on the weekly planner chats with Claude (Anthropic) to suggest a week. It needs an Anthropic API key, kept as a Worker secret (never in `wrangler.jsonc`):

1. Get a key at console.anthropic.com → API keys.
2. Cloudflare dashboard → Workers & Pages → autiboard → Settings → Variables and Secrets → **Add** → type **Secret**, name `ANTHROPIC_API_KEY`, paste the key. (Or `npx wrangler secret put ANTHROPIC_API_KEY`.)

Without the key the helper says "The planner helper isn't set up yet." and everything else works. Only the chat text and the planner (activity names, times, pictures) are sent; no child name, email or family data. Only parents can use it. Mention Anthropic as a processor in the privacy notice before turning it on.

## Local development

`cp .dev.vars.example .dev.vars`, then `npx wrangler d1 migrations apply autiboard --local` and `npx wrangler dev`. You are signed in as the `DEV_EMAIL` in `.dev.vars`.
