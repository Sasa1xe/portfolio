# Backend Developer Portfolio

A responsive portfolio starter built with React, Vite, and plain CSS.

## Run locally

1. Install Node.js (LTS recommended).
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Customize

- Personal info: `profile` object in `src/main.jsx` (name, email, github, linkedin).
- Projects: edit `src/data/projects.js`. Add an object to the list and a new card
  (plus its technology filter chip) appears automatically. Each project needs:
  `name`, `problem`, `technologies`, `features`, `repoUrl`, `status`.

## Build for production

```bash
npm run build
```

The production website will be generated in the `dist` folder.

See `DEPLOY.md` to put the site online for free.
