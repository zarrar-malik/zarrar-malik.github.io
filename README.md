# Zarrar Malik — Portfolio (HTML/CSS/JavaScript)

A warm, recruiter-friendly, static portfolio site built with plain HTML, CSS, and a small amount of JavaScript. Designed for GitHub Pages with a cream background, maroon accents, premium shadows, and subtle interactions.

## Features
- Static, GitHub Pages–friendly structure (no build tools or frameworks)
- Clean single-page navigation using in-page anchors (#work, #experience, #skills, #recognition, #contact)
- Responsive layout optimized for mobile stacking
- Polished hero section with CTA buttons and an animated internship badge (CSS-only)
- Lightweight reveal-on-scroll animations (IntersectionObserver) and a small “portfolio assistant” interaction

## Tech Stack
- HTML
- CSS
- JavaScript (no external dependencies)

## Project Structure
- `index.html` — Main page
- `style.css` — Theme and styling
- `script.js` — Mobile menu, reveal animations, and assistant interaction
- `assets/` — Images, logos, favicon, and resume PDF

## Setup & Deployment
1. Place all files at the repository root (or adjust paths if your structure differs).
2. Ensure GitHub Pages is configured to serve the correct branch/folder (typically the repository root).
3. Verify asset paths in `index.html` (all images and the favicon are referenced via relative `assets/...` paths).

## Accessibility Notes
- Meaningful `alt` text for images
- Keyboard focus styling via `:focus-visible`
- External links open in a new tab with `target="_blank"` and `rel="noreferrer"`
- Mobile navigation button includes `aria-expanded` and `aria-controls`

## Local Testing
- Open `index.html` in a browser.
- Test:
  - favicon visibility
  - all project images loading
  - internal anchor navigation
  - external links opening in a new tab
  - mobile menu toggle behavior
  - reduced-motion behavior (prefers-reduced-motion)

## License
Use and adapt freely for your own portfolio projects.