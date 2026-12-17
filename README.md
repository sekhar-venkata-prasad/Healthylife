# HealthyLife

HealthyLife is a static web project built with plain HTML, CSS, and JavaScript, configured with **Vite (`v8.4.4`)** for live local development and production builds.

## Project Structure

- `index.html` — Main HTML entry page
- `styles.css` — Page styles and layout
- `script.js` — Client-side JavaScript logic
- `assets/` — Static images and media files
- `vite.config.js` — Vite configuration setting the dev server to port `8080` (`strictPort: true`)
- `package.json` / `package-lock.json` — Project metadata, npm scripts, and locked dependencies

## Prerequisites

- [Node.js](https://nodejs.org) (LTS), which includes `npm`

## Getting Started

1. Open a terminal inside the project folder (`C:\Projects\HealthyLife` on this machine, or the cloned repository folder).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:8080/` in your browser. Edits to `index.html`, `styles.css`, or `script.js` update automatically.

> Note: `strictPort: true` is enabled in `vite.config.js`, so `npm run dev` exits with an error if port `8080` is already in use rather than switching ports silently.

## Available Commands

| Command           | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Starts the Vite dev server on `http://localhost:8080/` |
| `npm run build`   | Builds optimized production files into `dist/`         |
| `npm run preview` | Serves the built `dist/` folder locally for testing    |
| `Ctrl + C`        | Stops the running server in the terminal               |
