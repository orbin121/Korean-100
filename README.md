# Korean First 100 (PWA)

Plain HTML, CSS and JavaScript. No build step, server code or API keys.

Files: index.html (app and word list), manifest.webmanifest, sw.js (offline), three icon PNGs.

## Deploy with GitHub Pages
1. On github.com, create a new public repository, e.g. korean-100.
2. Choose "uploading an existing file", drag in all the unzipped files (not the zip), and commit.
3. Open Settings > Pages. Under "Build and deployment", pick "Deploy from a branch", branch main, folder / (root), then Save.
4. After a few minutes your URL is https://YOUR-USERNAME.github.io/korean-100/

Alternative: drag the unzipped folder onto https://app.netlify.com/drop and sign in to keep the site.

## Install on Android
Open the URL in Chrome, tap the three-dot menu, then "Add to Home screen" > "Install".

## Offline and data
- Open the app once while online; after that it works offline. Fonts are cached once they have loaded (open it a second time online to be sure); otherwise a system font is used.
- Progress is stored in the browser on that device. Clearing site data erases it, and it does not sync between devices.

## Updating
Upload the changed files and change ko100-v1 in sw.js to ko100-v2. Close and reopen the app.

## Local test
Run "python -m http.server" in this folder and open http://localhost:8000. Opening index.html directly will not enable installing or offline use.
