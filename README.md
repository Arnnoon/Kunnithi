# Kunnithi Treecharoensomboon · Interactive Portfolio

A premium, modern, and highly responsive static portfolio website. It features dynamic particle background animations, interactive mouse cursor highlighting, and frosted glass cards listing your public GitHub repositories. Built with pure vanilla technologies (HTML5, CSS3, and ES6 JavaScript), ensuring it loads near-instantly and is fully ready to deploy to GitHub Pages.

---

## ✨ Key Features

1. **Interactive Background Constellation:**
   - A full-screen `<canvas>` container rendering a custom particle network engine.
   - Elegant drifting nodes that connect via thin, fading vectors as they float near each other.
   - Performance optimized: Automatically adjusts density according to screen resolution.

2. **Cursor Highlight & Particle Gravity:**
   - A soft, bright radial gradient spotlight follows the mouse pointer dynamically.
   - The cursor acts as an attraction gravity field, drawing links and pulling nearby background particles toward the pointer.

3. **Glassmorphism Theme Layout:**
   - Frosted glass navbar header and project cards using modern `backdrop-filter` rules.
   - Smooth 3D-lift transformations, glowing borders, and drop-shadow styling transitions when hovering cards or buttons.

4. **Curated Projects Catalog:**
   - Pre-populated grid showing all 17 public repositories from your GitHub account (`Arnnoon`).
   - Clean, professional descriptions, categorized technology stack tags, and action links labeled `"View Project"`.

---

## 📁 Workspace Directory

```text
gh-portfolio/
├── assets/
│   └── resume.pdf                     # ATS-friendly PDF resume
├── css/
│   └── styles.css                     # Global design system (variables, glassmorphism, animations)
├── js/
│   ├── background.js                  # Particle network class, events, & cursor glow rendering loop
│   └── projects.js                    # Projects array data structure & HTML DOM injection compiler
├── index.html                         # Semantic HTML skeleton & responsive page sections
└── README.md                          # Technical overview and documentation
```

---

## ✏️ Customization & Editing

### Adding or Modifying Projects
All project data resides in [js/projects.js](js/projects.js). To add or edit a project card:
1. Append an object to the `projects` array:
   ```javascript
   {
     title: "project_name",
     description: "Short summary of what you built and how it functions.",
     links: [{label: "View Project", url: "https://github.com/Arnnoon/project_name"}],
     tags: ["Python", "JavaScript", "SQL"]
   }
   ```

### Customizing Styles and Colors
All color palette configurations are defined as CSS variables at the top of [css/styles.css](css/styles.css). Simply change the color hex/rgba values inside `:root` to apply a new theme:
```css
:root {
  --bg: radial-gradient(circle at 50% 50%, #0d121b 0%, #05070a 100%);
  --card: rgba(18, 22, 27, 0.65);
  --brand: #4ea1ff;
  --border: rgba(255, 255, 255, 0.08);
}
```

---

## 🚀 Quick Start Deployment

1. Create a public repository on GitHub named `<your-username>.github.io` (e.g. `Arnnoon.github.io`).
2. Commit and push all files in this workspace to the repository's `main` branch.
3. On GitHub, navigate to **Settings → Pages**.
4. Set Build and deployment Source to **Deploy from a branch**, select branch **`main`**, folder **`/root`**, and click save.
5. Your website will be live at `https://Arnnoon.github.io/` in minutes.

---

## 🛠 Local Preview

To preview modifications locally, simply open [index.html](index.html) directly in any web browser. No complex compilers, Node servers, or build cycles are needed.
