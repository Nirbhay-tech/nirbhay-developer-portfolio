# Nirbhay Ruhela — Developer Portfolio

A responsive React + Vite portfolio with a warm charcoal, amber and sage visual identity.

## Included
- Responsive navigation and mobile menu
- Hero, about, skills, projects, education and contact sections
- Animated section and project entrances (Framer Motion)
- GitHub and LinkedIn links
- Email contact action (opens the visitor's email app)
- Project visuals made with CSS/SVG (no external image dependency)
- SEO basics and social preview metadata

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy on Vercel
1. Push this project folder to a new GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy.

You can also deploy on Netlify with build command `npm run build` and publish directory `dist`.

## Personal details to verify before publishing
- Confirm the LinkedIn URL and email address in `src/App.jsx`.
- Check the repository URLs in `src/data/projects.js`. The attrition project currently links to the GitHub profile because an exact repository URL was not supplied.
- Update the project descriptions to match the exact features currently implemented.
- The current resume PDF is included at `public/Nirbhay-Resume.pdf`; replace it when your resume changes.
- Add your deployed portfolio URL to your resume after deployment.

## Customization
- Edit profile sections in `src/App.jsx`.
- Edit project names, descriptions, stacks and links in `src/data/projects.js`.
- Change colors and responsive styling in `src/styles.css`.
