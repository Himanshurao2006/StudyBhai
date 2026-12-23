# StudyPath — Coursaa-inspired frontend

An independent static learning-path web app built with HTML, CSS and vanilla JavaScript. Inspired only by the publicly visible subject combinations at https://coursaa-seven.vercel.app/. This is new source code, not the original site's source or a pixel-identical clone. It does not contain the original branding, videos, paid courses, credentials, private APIs or backend data.

## Run locally

Open index.html in your browser, or serve the folder:

    python -m http.server 8000

Visit http://localhost:8000. No npm installation, build step or environment variables are required.

## Publish on Vercel

1. Extract the ZIP.
2. Upload the contents of the coursaa-frontend folder to a new GitHub repository (index.html and vercel.json should be in the repository root).
3. In your Vercel dashboard choose Add New > Project and import that repository.
4. Use Framework Preset: Other; root directory: repository root; leave the build command unset, output directory: project root (or '.' if a value is needed).
5. Deploy. Vercel assigns a public URL.

Alternatively, if you have Node.js and the Vercel CLI, open a terminal inside the extracted project directory, run npx vercel login, then npx vercel --prod, and follow the setup prompts. No backend environment variables are required.

## GitHub Pages

Upload the project files to the root of your repository. Under Settings > Pages, select Deploy from a branch, main and / (root), then Save. All links and assets are relative so the app works at a repository subpath.

## Files

- index.html — page markup and accessibility structure
- assets/styles.css — responsive layout, color theme and cards
- assets/app.js — 8 tracks, original practice prompts, search/filtering, detail routes and progress
- vercel.json — static hosting configuration
- .gitignore — excludes local deployment metadata and environment files
- README.md — setup and usage

The My Learning page tracks paths you have opened and completion is saved in the current browser (localStorage). There is no account, cross-device synchronization, server database, payment integration or original course content.

To customize paths, edit the topics and courses arrays in assets/app.js. To rename the app, replace StudyPath in index.html and README.md. Add learning resources only when you have permission to distribute them.

If you fork this project, review third-party rights before adding any original Coursaa branding, assets or course material.
