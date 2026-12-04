# Frontend build README

Current documentation for this app is in `../README.md` (`apps/frontend_custom_app/README.md`).

This folder is the npm package `frappe-ui-frontend`; run `npm install` here, not in `apps/frontend_custom_app`.
`package.json` declares `npm run dev`, `npm run build`, `npm run preview`, Vite, Vue 3, Vue Router, Frappe UI, Tailwind, `@vitejs/plugin-vue`, PostCSS, Autoprefixer, `socket.io-client`; no Node/npm version pin.

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` runs `vite build --base=/assets/frontend_custom_app/frontend/ && node sync-student-portal.js`.
Output `../frontend_custom_app/public/frontend`; generated `../frontend_custom_app/www/student-portal.html`; not hand-edited. Run `bench build --app frontend_custom_app`, `bench build --app backend_custom_app`, `bench --site ... clear-cache`, `bench restart` from `frappe-bench`. See root README for app installation (`frappe`, `erpnext`, `education`, `hrms`, `backend_custom_app`, `frontend_custom_app`).
