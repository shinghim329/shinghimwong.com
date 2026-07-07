# shinghimwong.com

Personal portfolio site built with Next.js + Tailwind CSS, statically exported and deployed to GitHub Pages.

## Editing content

All the text on the site (name, bio, projects, experience, contact links) lives in one file:

- [src/data/content.ts](src/data/content.ts)

Edit that file and the whole site updates — no need to touch the components.

To add a resume PDF or headshot photo, drop the files into `public/` (e.g. `public/resume.pdf`) — the paths already referenced in `content.ts` point there.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Building

```bash
npm run build
```

This produces a static export in the `out/` folder (configured via `output: "export"` in [next.config.ts](next.config.ts)).

## Deploying to GitHub Pages (shinghimwong.com)

1. Create a GitHub repo and push this project to the `main` branch.
2. In the repo settings, go to **Pages** and set the source to **GitHub Actions**. The included workflow at [.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and deploys automatically on every push to `main`.
3. The `public/CNAME` file already contains `shinghimwong.com`, so GitHub Pages will serve the custom domain automatically once configured.
4. At your domain registrar, point DNS at GitHub Pages:
   - Add an `A` record for the apex domain (`shinghimwong.com`) pointing to GitHub's IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Add a `CNAME` record for `www` pointing to `<your-github-username>.github.io`.
5. Back in repo Settings → Pages, enter `shinghimwong.com` as the custom domain and enable **Enforce HTTPS** once DNS propagates.

Push to `main` and the site will build and deploy automatically.
