# PRD: Food Expiry Tracker (working title: ExpiryChef)

## 1. Problem
People buy food, forget it, and throw it away after it expires. This wastes money and food. Existing apps are mostly mobile-only, US/EU-focused, and often need signup or a paid plan.

## 2. Target users
- Students in hostels and shared flats
- Young adults and small households cooking at home
- Primary region: India (secondary: anywhere)

## 3. Goals
- Show what to eat first, in under 5 seconds of looking
- Adding an item takes under 5 seconds
- Suggest meals using items that are about to expire
- Work with no signup and no backend (data stays in the browser)

## 4. Non-goals (v1)
- No user accounts or cloud sync
- No barcode scanning
- No judging whether food is safe by smell or appearance
- No native mobile app

## 5. User stories
1. As a user, I add an item with an expiry date so I don't forget it.
2. As a user, I see items sorted by soonest expiry, color coded.
3. As a user, I mark an item as "used" or delete it.
4. As a user, I mark an item as "Use by" or "Best before" so I know how strict the date is.
5. As a user, I tap "What can I cook?" and see recipes using my soonest-expiring items.
6. As a user, I see a clear "expired" state so old items don't clutter the list.

## 6. Features

### MVP (v1)
| Feature | Details |
|---|---|
| Add item | Name, expiry date, type (Use by / Best before), optional quantity |
| Item list | Sorted by expiry. Red: 0-2 days, Yellow: 3-5 days, Green: 6+ days, Grey: expired |
| Actions | Mark used, delete |
| Storage | localStorage |
| Recipes | Find meals by ingredient for the 2-3 soonest-expiring items |
| Disclaimer | Footer text on food safety and no guarantees |

### v2 (only after v1 has real users)
- Quick-add buttons for common foods with default shelf life
- Browser notifications before expiry
- "Food saved" counter
- Own recipe JSON list with Indian dishes
- PWA (installable)

## 7. Data model
```json
{
  "id": "uuid",
  "name": "Milk",
  "expiryDate": "2026-11-15",
  "dateType": "use_by",
  "quantity": "1 L",
  "status": "active",
  "addedAt": "2026-11-10T10:00:00Z"
}
```
`status`: `active` | `used` | `deleted`

## 8. Tech stack
- HTML, CSS, vanilla JavaScript
- localStorage for data
- TheMealDB free API for recipes (test key `1`), or own JSON file
- GitHub Pages for hosting

## 9. API notes (recipes.json)
- Match recipes by ingredient name (lowercase, singular)
- Ignore pantry staples when matching: oil, salt, sugar, water, ghee, butter
- Show which ingredients the user is missing
- Show recipes using soon-expiring items first

## 10. Success metrics
- v1 deployed and working on a phone browser
- 10 real users try it for one week
- At least 3 pieces of written feedback
- Adding an item takes under 5 seconds (self-tested)

## 11. Risks
| Risk | Mitigation |
|---|---|
| Users stop entering items | Fast add flow, quick-add buttons in v2 |
| Crowded market | Narrow focus: web app, India-friendly, no signup |
| Wrong food safety impression | Clear Use by vs Best before labels and disclaimer |
| API limits or thin recipe data | Cache results; fall back to own JSON list |
| Recipe list too small | Keep adding dishes to recipes.json |

## 12. Legal and safety basics
- Footer disclaimer: informational only; always follow package dates; app does not judge food safety
- Privacy note: all data stays in the user's browser
- Credit APIs and assets used
- Add an MIT license to the repo

## 13. Open questions
- Recipe source:Uses own recipes.json(100+ indian dishes) 
- App name:ExpiryChef