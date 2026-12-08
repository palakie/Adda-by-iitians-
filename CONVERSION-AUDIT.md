# Static project audit

The supplied project archive was already a static website; it did not contain a Next.js or React application to convert.

## Verified
- No Next.js, React, JSX, TypeScript, node_modules, or framework runtime references were found in the project files.
- All page markup is standard HTML.
- Styling is in `css/style.css`.
- Interactive behavior is in `js/main.js` using browser-native JavaScript APIs.
- Navigation uses ordinary HTML links.
- Local page, stylesheet, script, icon, and image paths were checked; no broken local references were found.
- The project has a root `index.html` and a secondary `pages/menu.html` page.

## External resources
Google Fonts and food photography are loaded from external hosts. The site therefore needs an internet connection for those resources. The food photos are remote Swiggy CDN URLs, not locally bundled files.

## Run and deploy
Open `index.html` in a browser or deploy the project folder to GitHub Pages or Vercel. No package installation or build command is required.
