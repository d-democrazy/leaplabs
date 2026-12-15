# Leap Labs

Leap Labs is a technology education initiative for children and teenagers. This repository contains the source code for the Leap Labs public profile and landing website: a responsive, Indonesian-language introduction to its learning approach, student programs, institutional services, partners, and contact channels.

> **Business information note:** The details below describe the information currently represented in the website content. Confirm program availability, contact details, partner relationships, and other operational claims with Leap Labs before using this README as an official business or legal profile.

## Business overview

Leap Labs presents itself as a provider of practical, engaging technology education for learners from early childhood through high school. Its stated goal is to make technology easier for children to learn and to help them become active creators, problem-solvers, and explorers—not just passive users of devices.

The website's stated location is **Kediri, East Java, Indonesia**. The intended audiences and services represented in the site are:

- Children and teenagers, with programs organized by age and learning stage.
- Parents seeking hands-on technology and creative learning experiences.
- Schools and educational institutions interested in extracurricular programs, teacher training, or education-system development and consultation.

### Learning approach

The site describes a learning experience informed by:

- **Computational thinking:** logical reasoning and structured problem-solving.
- **STEAM education:** integration of Science, Technology, Engineering, Art, and Mathematics through practical projects.
- **Montessori-inspired learning:** learner exploration with educator guidance and room to learn at an individual pace.
- **Hands-on activities:** building, testing, and improving projects alongside programming, rather than relying only on screen-based activities.
- **Ethical and inclusive perspectives:** the site references responsible artificial intelligence and a global outlook as part of its educational vision.

The site also describes four periodic evaluations per year and student project presentations at Demo Day. Check with Leap Labs for current program terms and schedules.

### Student programs

The public profile currently presents four core programs:

| Program | Listed age range | Focus |
| --- | --- | --- |
| **Bricks** | 4–7 years | Creative exploration, design, and building with bricks. |
| **Coding** | 8–17 years | A progression from block-based coding toward Python and further programming concepts. |
| **Mechanics** | 8–17 years | Mechanical principles, design, testing, and iteration. |
| **Robotics** | 10–17 years | Building and programming robots through practical projects. |

Age ranges and curriculum descriptions are taken from the site's current content and may change.

### Institutional services and partnerships

In addition to student programs, the site describes opportunities for **school extracurricular/CCA programs**, **teacher or institutional training**, **partnerships**, and **education-system development and consultation**. The partners named in the current website content are:

- Surya Inspirasi Schools — Kediri
- Tahfidz Al Asyari Primary School — Kediri
- SDIT Al Azhar Kediri

Partner names are reproduced from the site content and should be confirmed before external publication.

## Website scope and current status

The application is a React single-page website built with Vite. Its active home page brings together:

- A hero section with calls to view programs and book a trial class.
- Program cards and links.
- Learning-approach articles.
- Partner logos, a classroom gallery, and contributor profiles.
- Frequently asked questions and contact information.
- Shared navigation, page loading feedback, and a footer.

At present, `/` is the implemented landing page. The following paths are explicitly routed to a shared **Coming Soon** page in the application:

`/programs`, `/programs/bricks`, `/programs/coding`, `/programs/mechanics`, `/programs/robotics`, `/curriculum`, `/about-us`, `/contact`, `/partnership`, `/join`, `/trial-class`, `/cca`, `/training`, and `/gallery`.

Unmatched paths display a not-found page. Some links in the content configuration point to paths that are not currently in the Coming Soon route list; check the routes in `src/App.jsx` and the link data before treating those destinations as available.

## Technology

- React 19
- React Router 7
- Vite 8
- Tailwind CSS 4 with the Vite plugin
- `react-markdown` for Markdown content
- Lucide React icons
- ESLint 10
- pnpm (lockfile included)

The project is JavaScript/JSX and uses the `@` alias for imports from `src/`.

## Getting started

Install a current Node.js version compatible with the installed Vite release and enable pnpm. From the repository root:

```sh
pnpm install
pnpm dev
```

Vite prints a local development URL in the terminal (typically `http://localhost:5173`). To create and preview a production build:

```sh
pnpm build
pnpm preview
```

Run the configured linter with:

```sh
pnpm lint
```

## Content and assets

Most landing-page copy and section data is kept separately from the React components in `src/contents/landing-page/`:

- `hero/`, `programs/`, `why-us/`, `partners/`, `gallery/`, `contributors/`, `faq/`, `navbar/`, and `footer/` contain JSON content.
- `why-us/articles/` contains Markdown articles that are loaded as raw content by Vite.
- `coming-soon-page/` and `not-found-page/` contain the shared error/placeholder page copy.
- `public/` contains public images, logos, icons, and program artwork. Files in this directory are served from the site root; reference them as `/...` paths in content.

To update existing section copy, edit its corresponding content file and retain the field names and identifiers expected by the components. New routes or sections may also require changes to the routing and layout code; changing a content link alone does not create a page.

## Build and deployment

`pnpm build` generates the static production bundle in `dist/`. Deploy that directory to a static web host. Because the site uses browser-based routing, configure the host to serve `index.html` for application routes so direct visits and page refreshes work correctly.

Before publishing, verify that:

- Contact details in `src/contents/landing-page/footer/footer.json` are current and approved. Social URLs and some contributor profile links are currently `#` placeholders.
- Program descriptions, age ranges, partner references, and educational claims are accurate and authorized.
- Routes linked from navigation, cards, and footer content are implemented or intentionally remain placeholders.
- Referenced public assets exist at their configured paths.

## Project structure

```text
src/
  App.jsx                 Route definitions and app-level loading behavior
  pages/                  Landing, coming-soon, and not-found pages
  components/             Reusable elements, layouts, fragments, and sections
  contents/               Editable page and section content
  hooks/                  Shared interaction and loading hooks
  assets/                 Imported source assets
public/                   Static images, logos, icons, and program media
```

## Repository scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Vite development server. |
| `pnpm build` | Create the production bundle in `dist/`. |
| `pnpm preview` | Preview the production bundle locally. |
| `pnpm lint` | Run ESLint across the project. |
