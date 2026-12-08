# Adda by IITians — static website

A responsive, multi-page static website built with plain HTML, CSS and vanilla JavaScript. No framework, package manager or build step is required.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server. Deploy the folder contents to GitHub Pages or Vercel.

## Structure

- `index.html` — homepage
- `pages/menu.html` — menu page
- `css/style.css` — all styling, responsive rules and motion
- `js/main.js` — sticky header, mobile navigation and scroll reveals
- `assets/` — original SVG brand mark and favicon

## Visual direction

The reference homepage uses a bold, image-led, editorial collage structure with a clear sequence of hero, brand story, promotional sections, location details and a strong footer. This site adapts those broad layout principles to Adda's quick-service / office-lunch positioning. The palette, logo, copy and food-category content are original to this implementation rather than copies of Tacos Aquí's identity or assets.

Approximate design tokens used here:

- Cream: `#F7F0E4`
- Paper: `#FFFAF1`
- Ink: `#191B18`
- Tomato red: `#D84332`
- Deep green: `#234B3D`
- Warm yellow: `#F3C94F`
- Display: Barlow Condensed (Google Fonts), 600–900
- Body: DM Sans (Google Fonts), 400–800
- Content max-width intent: 1500px; responsive horizontal padding from 22px to 88px

## Photo sourcing note

The outlet cover and menu-item image URLs currently point to Adda by IITians' Swiggy listing image CDN, not to Tacos Aquí or generic stock photography. They are remote assets, so an internet connection is needed for them to load. For a fully self-contained deployment, download the relevant images with permission and place them in `assets/`, then replace the CDN URLs in `index.html` and `pages/menu.html` with relative `../assets/...` paths. No authenticated Instagram account or verified Google Business photo set was found during research; the website does not pretend that menu photos are outlet-interior photographs.

## Business links used

- Swiggy listing: https://www.swiggy.com/city/gurgaon/adda-by-iitians-cyber-city-rest1458158
- Google Maps pin supplied for the outlet: https://maps.app.goo.gl/P1bVeoXUccAAGdmMA
- Phone supplied for the outlet: +91 97706 67037

## Before publishing

1. Confirm the exact street address / pin and phone number.
2. Confirm live menu prices and availability. Prices can vary between the outlet and delivery apps; starred menu prices are indicative references and should be checked before publishing.
3. Replace or locally host the Swiggy CDN images if the listing's image URLs or usage permissions change.
4. Add verified opening hours, WhatsApp link, and official social profile if available.


## Recent visual updates
- Updated the site palette to cocoa `#2B1D14` and saffron `#E8A24A`.
- Increased the homepage hero heading and added an 0.8-second fade-up entrance.
- Added local copies of the six photos supplied by the business owner in `assets/`.
- Set food gallery imagery to a 4:5 aspect ratio.
- Hid the ticker below 640px and kept the menu/gallery cards in a single column on mobile.
- Added an opening-hours panel above the footer on both pages. Since verified opening times were not supplied, it asks visitors to call; the current weekday is highlighted automatically.

Photo provenance: these six files were uploaded by the site owner in this conversation. They have not been independently verified as Instagram downloads. Replace them with Instagram originals if the owner provides the official profile or original image files.


## Flat GitHub repository version
This package intentionally places index.html, menu.html, style.css, main.js and all image assets in one directory. The HTML paths have been updated to match that flat structure. Upload all files in this directory to the root of your GitHub Pages repository.
