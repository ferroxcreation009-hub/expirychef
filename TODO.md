# TODO

Rule: finish each phase before starting the next. Don't add v2 features early.

## Phase 0: Setup
- [ ] Create GitHub repo (add README, MIT license, .gitignore)
- [ ] Add files: index.html, style.css, app.js
- [ ] Turn on GitHub Pages and confirm a blank page loads
- [ ] Copy PRD.md and CLAUDE.md into the repo

## Phase 1: Core app (weekend 1)
- [ ] Add-item form (name, expiry date, Use by / Best before)
- [ ] Save items to localStorage
- [ ] Load and render items on page load
- [ ] Sort by soonest expiry
- [ ] Color coding: red 0-2 days, yellow 3-5, green 6+, grey expired
- [ ] "Mark used" and "Delete" buttons
- [ ] Validate input (no empty name, no missing date)
- [ ] Test on phone screen size

## Phase 2: Recipes (weekend 2)
- [ ] Load recipes.json with fetch
- [ ] Match items to recipes, ignoring pantry staples
- [ ] Show missing ingredients per recipe
- [ ] Sort: recipes using soon-expiring items first
- [ ] Diet filter (veg / veg + egg / all)

## Phase 3: Polish and launch (weekend 3)
- [ ] Footer disclaimer and privacy note
- [ ] Use by vs Best before explanation text
- [ ] Clean empty states ("No items yet")
- [ ] README with screenshots and features
- [ ] Deploy to GitHub Pages
- [ ] Share with 10 people; collect feedback

## Phase 4: v2 (only after real feedback)
- [ ] Quick-add buttons with default shelf life
- [ ] Browser notifications
- [ ] "Food saved" counter
- [ ] PWA (installable, offline)
- [ ] Indian recipe JSON

## Learning checks (can I explain this in an interview?)
- [ ] How localStorage works and its limits
- [ ] How fetch and async/await work
- [ ] How I sort and compare dates
- [ ] How I handle API errors and null data