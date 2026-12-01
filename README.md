# Web App Launcher

A lightweight, responsive landing page and launcher for my collection of web applications, tools, and browser mini-games. Built with vanilla HTML, CSS, and JavaScript—no frameworks or build steps required.

## ✨ Features

- **Responsive Card Grid:** Adapts smoothly from desktop to mobile using CSS Grid.
- **Dark & Light Mode:** Automatically detects the user's system preference and includes a manual theme toggle persisted in `localStorage`.
- **Accessible & Semantic:** Cards are built as native `<a>` elements with keyboard focus states, `rel="noopener noreferrer"`, and reduced-motion support.
- **Dynamic Configuration:** Categories and apps are rendered directly from a single JavaScript array in `js/script.js`.
- **Flexible Icons:** Supports Font Awesome icons (`faIcon`), custom image paths (`icon`), or emojis (`emoji`), each with a customizable per-card accent color.

## 🚀 Featured Applications

| Application | Description | Link |
| :--- | :--- | :--- |
| **Morse Code Trainer** | Learn, practice, and translate Morse code. | [Launch App](https://adrienrenggli.github.io/Morse-training/) |
| **Games** | A collection of playable browser mini-games. | [Launch App](https://adrien.renggli.dev/games-hub/) |
| **Journal d'un chef** | Discover, create, and share recipes. | [Launch App](https://adrienrenggli.github.io/Cook-Book/) |

## 📁 Project Structure

```text
web-apps/
├── css/
│   └── styles.css      # Theme variables, layout, and card styling
├── images/             # Optional custom app icons/thumbnails
├── js/
│   └── script.js       # App directory data, card rendering, and theme toggle
├── index.html          # Main entry point
└── README.md           # Project documentation
```

## 🛠️ Adding a New App or Category

Open `js/script.js` and add a new object to the `categories` array:

```javascript
{
    name: "My New App",
    url: "https://example.com",
    description: "A short description of what the app does.",
    faIcon: "fa-solid fa-rocket", // Or use `icon: "images/app.png"` or `emoji: "🚀"`
    accent: "#10b981"             // Optional hex color for the icon badge & hover arrow
}
```

To group apps into a new section, simply add another category object with a `title` and an `items` array.

## 💻 Running Locally

Since this project uses plain HTML, CSS, and JavaScript, no installation is needed:

1. Clone the repository:
   ```bash
   git clone https://github.com/AdrienRenggli/web-apps.git
   ```
2. Open `index.html` directly in your browser (or serve it with any static server like VS Code's **Live Server**).

## 📄 Source

Created by [Adrien Renggli](https://github.com/AdrienRenggli). View the repository on [GitHub](https://github.com/AdrienRenggli/web-apps).