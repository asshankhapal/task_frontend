# Todo Frontend (React + Vite)

This is the frontend for the Todo app built with React and Vite. The instructions below will help you get the project running locally, explain the basic project layout, and describe how the frontend communicates with the backend.

Prerequisites
- Node.js (LTS recommended) and `npm` or `yarn` installed
- A running backend API (see `Todo/backend`) or a reachable API at `/api/todos`

Quick setup

1. Open a terminal in the frontend folder:

```powershell
cd "C:\Users\akash\Desktop\Coding\react_new\Todo\frontend"
```

2. Install dependencies:

```powershell
npm install
# or
yarn
```

3. Start the dev server with hot reload:

```powershell
npm run dev
# or
yarn dev
```

4. Open your browser at `http://localhost:5173` (Vite's default) — the terminal shows the exact URL.

Build for production

```powershell
npm run build
# then preview the production build locally
npm run preview
```

Project structure (high level)
- `src/` — application source code (components, pages, styles)
- `public/` — static assets copied to the build
- `index.html` — Vite entry page
- `vite.config.js` — Vite configuration
- `package.json` — npm scripts and dependencies

How the frontend works (simple explanation)
- The app is a single-page React application powered by Vite for fast development builds.
- UI is split into small React components (for example `Navbar` and `Footer`) located under `src/components/`.
- Pages (routes) are in `src/pages/` and are displayed via client-side routing (if `react-router` is used).
- The main entry `src/main.jsx` mounts the React app and loads global styles from `src/index.css`.

API integration
- The frontend talks to the backend using the `/api/todos` endpoints. Example requests:
	- `GET /api/todos` — list todos
	- `POST /api/todos` — create a todo
	- `PUT /api/todos/:id` — update a todo
	- `DELETE /api/todos/:id` — delete a todo

If your backend is running on a different origin/port, update the API base URL in the source where fetch/axios is configured (search for `fetch('/api/todos'` or `axios`). Vite dev server normally proxies or uses CORS — ensure backend allows CORS.

Local recovery notes
- If you accidentally delete files, and they were previously committed, you can restore them with `git restore <path>` or `git checkout -- <path>`.

Tips
- Use `npm run dev` while developing — Vite provides instant updates.
- Commit often and push frontend to its own branch or repo to avoid accidental merges with backend files.

If you want, I can:
- add a short section with exact file responsibilities (list components and routes),
- set up a Vite proxy to point `/api` to the backend during development, or
- create a simple `Makefile`/script to start both frontend and backend together.

