# Samantha Permejo – Portfolio

React + Vite. Content lives in `src/data/*.json`.

## Run
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/

## Update content
- `src/data/site.json`     name, contact, about, education
- `src/data/projects.json` projects. Fill `image` (e.g. "/projects/osa.png"), `github`, `demo` to show them.
  Put screenshots in `public/projects/`. Empty fields stay hidden.
- `src/data/skills.json`   skills and certifications

## Deploy (Vercel)
Push to GitHub, import the repo at vercel.com, click Deploy (Vite is auto-detected).
