# GenAI Frontend

A React, TypeScript and Vite app that works as a launcher for GenAI modules. The home page lists available modules as cards, and each card opens its module through React Router. The first module is a Task Manager.

## Adding a module
Add an entry to the `modules` array in `src/App.tsx` and a route for its path.

## Getting started
```bash
npm install
npm run dev
```

Other scripts:
- `npm run build` - type-check and build for production
- `npm run lint` - run ESLint
