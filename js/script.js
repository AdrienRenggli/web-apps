document.addEventListener("DOMContentLoaded", () => {
    const categories = [
        {
            title: "Applications",
            items: [
                {
                    name: "Morse Code Trainer",
                    url: "https://adrienrenggli.github.io/Morse-training/",
                    description: "Learn, practice, and translate Morse code.",
                    faIcon: "fa-solid fa-tower-cell",
                    accent: "#3b82f6"
                },
                {
                    name: "Games",
                    url: "https://adrien.renggli.dev/games-hub/",
                    description: "A collection of playable browser mini-games.",
                    faIcon: "fa-solid fa-gamepad",
                    accent: "#8b5cf6"
                },
                {
                    name: "Journal d'un chef",
                    url: "https://adrienrenggli.github.io/Cook-Book/",
                    description: "Discover, create, and share recipes.",
                    faIcon: "fa-solid fa-kitchen-set",
                    accent: "#f59e0b"
                }
            ]
        }
        // Add another category object here anytime (e.g., "Games" or "Experiments")
    ];

    function createIconBadge(app) {
        const badge = document.createElement("div");
        badge.className = "icon-badge";

        if (app.icon) {
            const img = document.createElement("img");
            img.src = app.icon;
            img.alt = `${app.name} icon`;
            badge.appendChild(img);
        } else if (app.faIcon) {
            const icon = document.createElement("i");
            icon.className = `${app.faIcon} app-fa-icon`;
            icon.setAttribute("aria-hidden", "true");
            badge.appendChild(icon);
        } else if (app.emoji) {
            const emojiSpan = document.createElement("span");
            emojiSpan.textContent = app.emoji;
            emojiSpan.className = "emoji-icon";
            emojiSpan.setAttribute("aria-hidden", "true");
            badge.appendChild(emojiSpan);
        }

        return badge;
    }

    function createAppCard(app, index) {
        const li = document.createElement("li");
        li.style.animationDelay = `${index * 60}ms`;

        const link = document.createElement("a");
        link.className = "app-card";
        link.href = app.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        if (app.accent) {
            link.style.setProperty("--accent", app.accent);
        }

        const top = document.createElement("div");
        top.className = "card-top";
        top.appendChild(createIconBadge(app));

        const arrow = document.createElement("i");
        arrow.className = "fa-solid fa-arrow-up-right-from-square card-arrow";
        arrow.setAttribute("aria-hidden", "true");
        top.appendChild(arrow);

        const body = document.createElement("div");
        body.className = "card-body";

        const title = document.createElement("h3");
        title.textContent = app.name;

        const description = document.createElement("p");
        description.textContent = app.description;

        body.appendChild(title);
        body.appendChild(description);

        link.appendChild(top);
        link.appendChild(body);
        li.appendChild(link);

        return li;
    }

    // Render all categories
    const container = document.getElementById("categoriesContainer");
    categories.forEach((category) => {
        if (!category.items || category.items.length === 0) return;

        const section = document.createElement("section");
        section.className = "category";

        const heading = document.createElement("h2");
        heading.className = "category-title";
        heading.textContent = category.title;

        const list = document.createElement("ul");
        list.className = "apps-grid";

        category.items.forEach((app, idx) => {
            list.appendChild(createAppCard(app, idx));
        });

        section.appendChild(heading);
        section.appendChild(list);
        container.appendChild(section);
    });

    // Theme handling (saved preference -> OS preference -> light)
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle.querySelector("i");

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }

    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
    });
});