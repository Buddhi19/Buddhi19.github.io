# Personal Portfolio Website

A personal portfolio built with React, Vite, React Router, and CSS modules.

This repo is open to reuse. Feel free to clone it, customize the content, and turn it into your own personal website.

I also used Codex to help with parts of the implementation and refinement of the site. If you are building your own version, you can use Codex too for styling, layout changes, refactors, copy cleanup, and general implementation support.

## Live Site

[`buddhi19.github.io`](https://buddhi19.github.io/)

Full commit history prior to the canonical-URL migration lives at [Buddhi19/portfolio](https://github.com/Buddhi19/portfolio).

## Quick Start

```bash
git clone https://github.com/Buddhi19/Buddhi19.github.io.git
cd Buddhi19.github.io
npm install
npm run dev
```

## Commands

| Task | Command |
| --- | --- |
| Start local dev server | `npm run dev` |
| Build production bundle | `npm run build` |
| Preview production build | `npm run preview` |
| Deploy to GitHub Pages | `npm run deploy` |

## Clone It And Make It Yours

Use this project as a base if you want a personal site with separate pages for:

- Home
- Education
- Publications
- Awards
- Experience
- Projects
- Skills
- Extra activities
- Contact

### Fast edit checklist

- Replace the profile photo and resume in `src/assets`
- Update your name, intro, and social links in `src/sections/Hero`
- Replace news, education, publications, awards, and work experience content in `src/sections`
- Update the GitHub Pages URL in `package.json`
- Replace logos, PDFs, certificates, and images with your own files

## Project Structure

```text
src/
  assets/                 images, logos, PDFs
  components/             shared UI such as the navbar
  pages/                  route-level pages
  sections/
    Hero/
    News/
    Education/
    Publications/
    Awards/
    Work-Experience/
    Projects/
    Skills/
    Extra/
    Contact/
```

## Deployment

This project is already configured for GitHub Pages via `gh-pages`.

Build only:

```bash
npm run build
```

Build and deploy:

```bash
npm run deploy
```

That publishes the `dist` directory.

## Reuse Notes

<details>
<summary>What should I change before publishing my own version?</summary>

- Portfolio text, profile links, and contact details
- Resume and downloadable files
- Certificates, awards, and publication links
- Logos and organization-specific media
- `homepage` in `package.json`

</details>

<details>
<summary>Where can Codex help most?</summary>

- Restructuring the page layout
- Converting sections into separate pages
- Polishing CSS and card layouts
- Tightening long pages into shorter, denser ones
- Rewriting section content cleanly
- Refactoring components and styles without breaking the app

</details>

<details>
<summary>Tech stack</summary>

- React 18
- Vite 5
- React Router
- CSS Modules
- GitHub Pages deployment with `gh-pages`

</details>

## License / Reuse

Feel free to clone and adapt this project for your own portfolio.

Before publishing your own version, replace the template content, files, links, and documents with your own.
