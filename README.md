<div align="center">

# 🥘 ExpiryChef

### Use your food before it expires, and know what to cook with it.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20the%20App-2f9e5e?style=for-the-badge&logo=githubpages&logoColor=white)](https://ferroxcreation009-hub.github.io/expirychef/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ankush-khan-6a6219411/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

<!-- Add a screenshot: save it as images/screenshot.png, then paste: ![ExpiryChef screenshot](images/screenshot.png) -->

## 🚀 Live Demo

**👉 [ferroxcreation009-hub.github.io/expirychef](https://ferroxcreation009-hub.github.io/expirychef/)**

No signup, no install. Open it in any browser, on your phone or laptop.

## 💡 Why I built this

Add one or two sentences here in your own words. For example: why food waste bothers you, or what happened in your hostel that made you build this.

## ✨ Features

- 🗓️ **Track expiry dates** for any food, with a *Use by* or *Best before* label and an optional quantity
- 🚦 **Color-coded list**, sorted by soonest expiry: red (0-2 days), yellow (3-5), green (6+), grey (expired)
- ✅ **Mark used** or **Delete** items in one tap
- 🍳 **"What can I cook?"** suggests recipes from 100+ Indian dishes, using the food you already have
- 🧠 **Smart matching:** ignores pantry basics (oil, salt, sugar, water, ghee, butter) and ranks recipes that use soon-to-expire items first
- 🥦 **Diet filter:** all, veg, or veg + egg
- 🔒 **Private by design:** no accounts and no server; your data stays in your browser (localStorage)

## 🛠️ Tech stack

| Part | Choice |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom emoji theme) |
| Logic | Vanilla JavaScript (no frameworks) |
| Data | `recipes.json` (my own recipe list), browser localStorage |
| Hosting | GitHub Pages |

## 📁 Project structure

```
expirychef/
├── index.html        # page structure
├── style.css         # base styles
├── emoji-theme.css   # green emoji theme
├── app.js            # app logic
├── recipes.json      # 100+ Indian recipes
├── PRD.md / TODO.md  # product plan and task list
└── LICENSE
```

## 💻 Run locally

The recipe feature loads `recipes.json`, so open the project through a local server (not by double-clicking `index.html`):

```bash
git clone https://github.com/ferroxcreation009-hub/expirychef.git
cd expirychef
python -m http.server 8000
```

Then visit **http://localhost:8000**. In VS Code you can also use the **Live Server** extension.

## 🗺️ Roadmap

- [ ] Quick-add buttons for common foods
- [ ] Expiry reminders (browser notifications)
- [ ] "Food saved" counter
- [ ] Installable app (PWA) with offline support
- [ ] More recipes and ingredient synonyms

## ⚠️ Disclaimer

ExpiryChef is for information only. Always follow the date and storage instructions on the package. The app does not judge whether food is safe to eat.

## 🤖 Built with

Planned and tested by me, with AI assistants (Claude and GitHub Copilot) helping to write code.

## 👤 Author

**Ankush Khan**

[![GitHub](https://img.shields.io/badge/GitHub-ferroxcreation009--hub-181717?logo=github&logoColor=white)](https://github.com/ferroxcreation009-hub)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ankush%20Khan-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ankush-khan-6a6219411/)

## 📄 License

MIT. See [LICENSE](LICENSE).

---

<div align="center">

If you find this useful, give it a ⭐ and share your feedback!

</div>
