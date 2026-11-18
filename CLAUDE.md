# CLAUDE.md

## Project
Food Expiry Tracker: a static web app that tracks food expiry dates and suggests recipes from items about to expire. See `PRD.md` for requirements and `TODO.md` for the task list.

## About the developer
First-year CS student. Knows HTML, CSS, JavaScript, Python. This is a learning project and a portfolio piece, so the code must be something he can explain in an interview.

## Tech stack
- HTML, CSS, vanilla JavaScript (no frameworks, no build step)
- localStorage for all data (no backend, no accounts)
- recipes.json for recipes
- Hosted on GitHub Pages

## File structure
```
index.html   # structure
style.css    # styling
app.js       # logic
PRD.md
TODO.md
CLAUDE.md
```

## How to work with me
- Explain before writing: say what you plan to do and why, in a few lines.
- Build in small steps, one TODO item at a time. Don't implement later phases early.
- Keep code simple and commented where the logic isn't obvious. Prefer readable over clever.
- Do not add libraries, frameworks, or build tools unless I ask.
- Be honest. If my idea or code is wrong, say so and explain. Don't agree by default.
- When reviewing my code, list real bugs first, then style issues.
- After finishing a task, tell me what to test manually.

## Code conventions
- `const` and `let`, never `var`
- `async/await` with `try/catch` for all fetch calls
- Small functions with one job and clear names (e.g. `addItem`, `renderItems`, `getExpiryStatus`)
- Dates stored as `YYYY-MM-DD` strings; compare using Date objects at midnight to avoid time zone bugs
- Always escape or use `textContent` when inserting user text into the DOM (no raw `innerHTML` with user input)
- Wrap every localStorage read and write in `try/catch` and handle empty or corrupted data

## Data model
```json
{ "id": "uuid", "name": "Milk", "expiryDate": "2026-11-15",
  "dateType": "use_by", "quantity": "1 L", "status": "active",
  "addedAt": "ISO timestamp" }
```
`dateType`: `use_by` | `best_before`. `status`: `active` | `used` | `deleted`.

## Expiry colors
- Red: 0-2 days left
- Yellow: 3-5 days left
- Green: 6+ days left
- Grey: expired

## API rules (recipes.json)
## Recipes
- Load recipes from recipes.json (no external API).
- Match by ingredient name (lowercase, singular).
- Ignore pantry staples: oil, salt, sugar, water, ghee, butter.
- Show missing ingredients; list recipes using soon-expiring items first.

## Safety and legal rules
- Never state or imply that an expired food is safe to eat.
- Keep the footer disclaimer: informational only; follow package dates; app does not judge food safety.
- Never commit secrets or API keys. If a private key is ever needed, use a serverless proxy (Cloudflare Workers, Netlify, or Vercel functions), not client-side code.
- Don't copy text, images, or recipes from other sites. Credit APIs used.

## Out of scope (for now)
Accounts, cloud sync, barcode scanning, native app, notifications. Add only after v1 has real users.

## Testing checklist
- Add, mark used, and delete items; refresh the page and confirm data persists
- Try an empty form and invalid dates
- Item expiring today, tomorrow, and in the past show the right color
- Search an ingredient with no recipes and confirm there is no crash
- Turn off the internet and confirm a friendly error appears
- Check on a phone-sized screen
@PRD.md