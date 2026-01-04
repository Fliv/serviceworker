# Offline Fallback Demo with Service Worker

This project demonstrates how to use a Service Worker to provide a seamless offline experience.

## Features
- **Rich Aesthetics**: Glassmorphism design and dark mode.
- **Service Worker**: Caches critical assets for offline use.
- **Offline Fallback**: Automatically serves a custom `offline.html` page when the user is offline and tries to navigate to an uncached page.

## How to Run

Service Workers require a secure context (HTTPS) or `localhost`. They will **not** work if you simply open the `index.html` file directly in your browser (file:// protocol).

### Option 1: Using VS Code Live Server
1. Install the "Live Server" extension in VS Code.
2. Right-click on `index.html` and select "Open with Live Server".

### Option 2: Using Python
Run the following command in your terminal in this directory:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: Using Node.js (npx)
```bash
npx http-server .
```

## Testing the Offline Mode
1. Open the application in your browser.
2. Open DevTools (F12) -> Application -> Service Workers.
3. Ensure the "Update on reload" is mostly unchecked to test true caching, but for development, checking it helps update the SW.
4. Go to the "Network" tab and set the throttling to "Offline".
5. Reload the page (it should load from cache).
6. Click the "Test 404/Offline" button. Since the destination page doesn't exist and you are offline, you will see the **Offline Fallback** page.
