# Mave M. Ancog — Developer Portfolio

A responsive, single-page portfolio for a BSIT student at Davao Oriental State University. It introduces Mave, highlights technical interests and academic projects, and provides contact options.

## Features

- Sticky navigation with active section highlighting and a mobile menu
- Animated role text, smooth scrolling, and section transitions
- Reduced-motion support and keyboard focus styles
- Project cards with abstract illustrations
- Email draft form and direct contact links
- Configurable original portrait and CV PDF

## Technologies

HTML5, CSS3, and vanilla JavaScript. No installation or build step is required.

## Folder structure

    index.html
    css/style.css
    js/script.js
    assets/images/ORIGINAL-PORTRAIT-PLACEHOLDER.txt
    assets/documents/CV-PLACEHOLDER.txt
    README.md

## Preview locally

Open index.html in a modern browser. The navigation and project content work directly from the local file.

## Add the portrait and CV

Place the original photograph in assets/images and the actual PDF in assets/documents. In js/script.js, replace the null values in the assets object with the corresponding relative paths. The portrait is cropped to fit its frame. Until a PDF is configured, the CV button displays an availability message.

The contact form opens a prefilled draft in the visitor's email application. Sending happens in that application. No backend is configured.

## Publish with GitHub Pages

1. Create a GitHub repository and upload or push these files when ready.
2. Open the repository's Settings, then Pages.
3. Under Build and deployment, select Deploy from a branch.
4. Select the desired branch and the root folder, then save.
5. Open the published URL shown in Pages after deployment completes.

Keep the relative folder paths and filename capitalization unchanged when publishing.
