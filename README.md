# Jeremy Design Check

A web app that reviews LWN mockups against Jeremy's design standards before you send them to him.
Anyone with the link (and the team access code) can use it. Nobody needs a Claude account.

- Upload PNG/JPG/WebP screenshots, or paste a Figma frame link.
- Import Jeremy's copy from a PDF, a Google Doc, or a Drive PDF (or paste it).
- Get a readiness score, pinned issues on the design, and a fix for each.

The AI review runs on your Anthropic API key, which stays on the server. Expect roughly a few cents per check
(a long page is reviewed in batches of 4 slices; each batch is one API call).

## Deploy on Vercel (about 10 minutes)

1. Create a free account at https://vercel.com and install nothing else.
2. Put this folder in a GitHub repository (or use `npx vercel` from this folder).
3. In Vercel: **Add New → Project**, import the repository, keep the defaults, and deploy.
4. In the project's **Settings → Environment Variables**, add:

| Name | Value | Required |
|---|---|---|
| `ANTHROPIC_API_KEY` | Your key from https://console.anthropic.com → API Keys | Yes |
| `ACCESS_CODE` | Any code your team will type once, e.g. `lwn-2026` | Strongly recommended: without it, anyone who finds the link can spend your API credit |
| `FIGMA_TOKEN` | A Figma personal access token (Figma → Settings → Security → Personal access tokens, with "File content: read" scope). The token's account must have access to the files. | Only for Figma links |
| `ANTHROPIC_MODEL` | Defaults to `claude-sonnet-5-5`. Set `claude-opus-5-5` for the most careful reviews (costs more). | No |

5. Redeploy (Deployments → ⋯ → Redeploy) so the variables take effect. Share the URL and the access code.

## Using it

- **Figma link:** select the frame in Figma, then right-click → *Copy link to selection*. The link needs a `node-id`.
- **Google Doc:** the doc must be shared as *Anyone with the link can view*. Otherwise download it as PDF and upload it.
- **Page type:** pick "Sales page" when alternating section backgrounds are expected.
- **Your own extra rules:** typed rules are saved in each person's browser and sent with every check.

## Changing Jeremy's rules for everyone

Edit `lib/rules.js` (the `RULES` list), commit, and Vercel redeploys automatically. Each rule has a category,
an id, a severity (`must`, `should`, `consider`), the rule text, and the comment it came from.

## Running it locally

```
npm install
npx vercel dev
```

Then open http://localhost:3000. Set the same environment variables in a `.env` file (don't commit it).

## Files

- `public/index.html` — the page
- `api/review.js` — sends a batch of slices plus the rules to the Anthropic API
- `api/figma.js` — renders a Figma frame and slices it (uses `sharp`)
- `api/doc.js` — imports a shared Google Doc or Drive PDF
- `api/rules.js` — gives the page the rule list
- `lib/rules.js` — Jeremy's rules and the review prompt
