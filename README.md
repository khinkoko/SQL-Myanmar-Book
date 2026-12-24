# SQL Myanmar Book — Local Edition

Responsive SQL learning app built with React + Vite, installable on Android as a PWA.

## Features
- Home, responsive menu, loading screen
- Lessons 1–10 in Myanmar language
- Lesson completion tracking
- SQL playground powered by SQL.js / SQLite in the browser
- Multiple-choice quiz
- SQL examples, SQL usage guide, database documentation links, About
- Local Admin PIN setup and login
- Admin lesson editor for all 10 lessons
- Custom content create/delete management
- JSON backup and restore
- PWA support for Android installation

## Run locally
Requires Node.js 20+.
```bash
npm install
npm run dev
```
Open the local Vite URL printed in the terminal.

## Production build
```bash
npm run build
npm run preview
```

## Android installation
Deploy the `dist/` directory to an HTTPS static host. Open it in Chrome on Android and choose Install app / Add to Home screen. This is a PWA; a Play Store APK/AAB needs a separate Android wrapper/build.

## Local-only data and security
- Admin PIN, lessons, progress and custom content are saved in browser localStorage.
- Data does not sync between devices or browsers.
- Clearing browser storage may delete saved data. Use Backup Download regularly.
- Local PIN is a convenience lock, not secure server authentication. Anyone with access to developer tools/device profile may inspect or alter local data.
- Do not use this local-only setup for sensitive or public multi-user administration.
- SQL.js runs a temporary SQLite learning sandbox in the browser, not a production database server.
