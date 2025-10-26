Bathroom Tile Calculator
=========================

Simple HTML/CSS/JS app to estimate floor and wall tiles required for a bathroom and show a basic blueprint visualization.

Files
- `index.html` — main UI
- `assets/css/styles.css` — styling
- `assets/js/calculator.js` — tile calculation logic (exported function)
- `assets/js/visualization.js` — canvas drawing for floor and walls
- `assets/js/main.js` — UI wiring

Usage
1. Open `index.html` in a browser (Chrome/Edge/Firefox). No build is required.
2. Enter dimensions (all in millimeters). Choose waste % (default 10%).
3. Click Calculate. Results and a visual blueprint will appear.

Notes
- This tool approximates tile counts by counting the number of whole tiles across/along each surface, then applying a waste allowance.
- Door subtraction is an approximate tile-area subtraction by counting how many tiles the door would occupy.
- The visualization is a simplified blueprint for guidance — always verify measurements before ordering tiles.

License: MIT
