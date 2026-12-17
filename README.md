# MAAKTEK SOLUTIONS — Website

Corporate website for **MAAKTEK SOLUTIONS**, a Design & Product Company focused on
Intelligent Electronics, AI, IoT, Embedded Systems and Semiconductor Services.

## Project Structure

```
maaktek-website/
├── index.html                  # Main page (single-page site)
├── products.html               # Products page (IETM, Factory 4.0, VIO, CNC)
├── README.md
└── assets/
    ├── css/
    │   └── style.css           # All site styles + animations
    ├── js/
    │   └── script.js           # Starfield canvas, scroll reveals, atom parallax, navbar
    └── images/
        ├── logos/
        │   ├── logo1.svg       # MAAKTEK symbol
        │   ├── logo2.svg       # MAAKTEK SOLUTIONS wordmark
        │   └── logo3.svg       # "Energizing Innovation" tagline
        ├── mission/
        │   ├── mission-globe.png
        │   ├── mission-mars.png
        │   └── mission-city.png
        └── ppt/
            └── slide*.png      # Icons & images extracted from the company profile
```

## Run Locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Tech Stack

-   HTML5, CSS3 (custom properties, 3D transforms, keyframe animations)
-   Vanilla JavaScript (Canvas starfield, IntersectionObserver reveals)
-   Google Fonts: Orbitron & Rajdhani
