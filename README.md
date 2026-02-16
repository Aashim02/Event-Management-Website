# Event Management Website

## GitHub Pages Deployment (Static Site)

### Option A: Deploy from root (recommended)
1. Create a GitHub repository.
2. Upload all files in this project root (index.html, css/, js/, etc.).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or `master`) and **/** (root)
5. Click **Save**.
6. After a minute, your site will be live at the URL shown on the Pages screen.

### Option B: Deploy from `/docs`
1. Create a `docs/` folder and move all site files into it.
2. Push changes to GitHub.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or `master`) and **/docs**
5. Click **Save** and wait for the published URL.

## Notes
- Ensure your entry file is `index.html`.
- Keep asset paths relative (already done).
- Any update requires a new push to GitHub.
