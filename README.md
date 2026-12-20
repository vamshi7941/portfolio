# Vamshidhar Dawoor - Portfolio

A responsive portfolio for **Vamshidhar Dawoor**, Full-Stack Developer. The site presents my experience, technical toolkit, highlighted projects, and contact information.

**Live site:** https://vamshi7941.github.io/portfolio/

## Highlights

- Animated, mobile-friendly interface
- About, experience, project, and contact sections
- Filterable project portfolio and project detail views
- Responsive navigation and email-based contact form
- GitHub Pages deployment through GitHub Actions

## Featured Work

- Interactive 3D Car Specification Viewer
- Sri Naveena Sweets & Bakery
- Hamsini Silks
- Bus Dost
- Lost & Found

## Technology Stack

- **Frontend:** React, TypeScript, Vite, Vue.js, Nuxt.js, Tailwind CSS
- **Backend:** Node.js, Express.js, Java, Spring Boot
- **Databases:** MongoDB, PostgreSQL
- **Other Tools:** Git, GitHub, REST APIs, JWT, Kafka

## Local Development

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite prints the local URL when the development server starts.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The production output is written to `dist/`.

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml`.

1. Push changes to the `main` branch.
2. Open **Repository Settings > Pages**.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Wait for the **Deploy Portfolio** workflow to finish.

The workflow also passes `enablement: true` to `actions/configure-pages` so it can attempt to enable Pages automatically. If GitHub reports that Pages is unavailable, an organization or repository administrator may need to enable Pages once from **Settings > Pages**.

The workflow installs dependencies, runs lint and build checks, uploads `dist/`, and deploys the site to GitHub Pages.

## Contact

- **Email:** vamshidhardawoor644@gmail.com
- **GitHub:** https://github.com/vamshi7941
- **LinkedIn:** https://www.linkedin.com/in/vamshidharonline
