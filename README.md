# Shaikh Arib Bagwan — Portfolio (JavaScript version)

This version keeps the original portfolio design and content. The only code-language change is from TypeScript/TSX files to JavaScript/JSX files.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open the extracted project folder in VS Code.
4. Open a terminal in that folder and run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL shown by Vite.

## Build
```bash
npm run build
```
The production files will be created in the `dist` folder.

## What changed
- `src/App.tsx` → `src/App.jsx`
- `src/main.tsx` → `src/main.jsx`
- `vite.config.ts` → `vite.config.js`
- Removed the TypeScript dependency.
- Kept the original React components, Tailwind classes, CSS, content, interactions, and design unchanged.

## Before publishing
Update the email, GitHub, LinkedIn and resume URL in the centralized `PORTFOLIO_CONFIG` object in `src/App.jsx`. Add your certificate files to `public/certificates/` using the file names referenced in the configuration.
