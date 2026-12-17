# Onyinyechi Mary Okwu — Portfolio Website

The personal portfolio website of **Onyinyechi Mary Okwu**, AI Automation Specialist.

🌐 **Live site:** https://onyinyechiokwu22-ship-it.github.io

## About this site

A fast, static website built with plain HTML, CSS, and a small amount of JavaScript — no frameworks, no build step. It is hosted free with GitHub Pages: because this repository is named `onyinyechiokwu22-ship-it.github.io`, GitHub automatically publishes it as a website.

Sections: Introduction · About · Technical Skills · Featured Projects · Work Experience · Education · Contact. Fully responsive on mobile and desktop.

## Files

| File | Purpose |
|---|---|
| `index.html` | All page content, in clearly marked sections |
| `style.css` | All styling (colours are defined once at the top, in `:root`) |
| `script.js` | Mobile menu toggle and footer year only |

## How to update

- **Change text** (about, experience, education, contact): edit the matching section in `index.html` — each section starts with a comment like `<!-- ===== About ===== -->`.
- **Add a project:** copy one `<article class="card project">…</article>` block inside the Featured Projects section, change the title, description, tools, status badge, and link. Use badge class `badge-done` for completed projects and `badge-concept` for projects under development.
- **Add a skill:** add one `<li>Skill name</li>` line in the Technical Skills list.
- **Change colours:** edit the variables at the top of `style.css`.

After editing, commit and push — GitHub Pages republishes the site automatically within a minute or two.
