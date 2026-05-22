# StartPlaying clone

Vite + React + Tailwind front-end clone (mock data, client-side only).

## Local development

```bash
pnpm install
pnpm dev
```

Production build:

```bash
pnpm run build
pnpm preview
```

## Deploy on Coolify (Git + Dockerfile)

1. Push this repository to GitHub or GitLab.
2. In Coolify: **Project** → **+ New Resource** → **Application**.
3. **Source**: connect your Git provider, select this repo and branch (e.g. `main`).
4. **Build**:
   - Build pack: **Dockerfile**
   - Dockerfile path: `/Dockerfile` (default)
5. **Network**:
   - Container port: **80**
   - Add your domain or use the generated URL; enable HTTPS (Let's Encrypt) if needed.
6. **Deploy** and confirm build logs finish (Node build stage, then nginx image).
7. Optional: enable **auto-deploy** on push via the Git webhook.

**Health check (optional):** HTTP `GET /` on port 80.

No environment variables are required for the current app.

## Docker (local smoke test)

```bash
docker build -t startplaying-clone .
docker run --rm -p 8080:80 startplaying-clone
```

Open http://localhost:8080
