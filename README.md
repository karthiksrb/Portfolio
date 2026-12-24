# Karthik A — Software Engineer Portfolio

Personal portfolio website for **Karthik A**, a Software Engineer at ThoughtFocus based in Bengaluru, India. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Dark / Light Theme Toggle**: Defaults to dark mode with preference persisted in `localStorage`.
- **Animated Mesh Background**: Interactive mouse-following lighting and soft animated gradients (`MeshBackground`).
- **Centralized Content**: Portfolio data (hero, timeline, skills, experience, projects, certificates) lives in `content/portfolio.ts`.
- **Sections**:
  - Hero with resume download, GitHub, LinkedIn, and contact links
  - Chronological career & education timeline (`Timeline`)
  - Categorized skills grid (`Skills`)
  - Experience cards (`ThoughtFocus`)
  - Expandable project case studies (`Projects`)
  - Certificate gallery with lightbox preview (`Certificates`)
  - Live GitHub repository feed with language breakdown and offline fallback (`GitHubActivity`)
  - Contact form powered by EmailJS (`ContactForm`)
- **SEO**: Includes `app/robots.ts`, `app/sitemap.ts`, Open Graph, and Twitter metadata.

## Tech Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Contact Form**: EmailJS (`@emailjs/browser`)
- **Fonts**: Inter, Space Grotesk, JetBrains Mono (via `next/font/google`)

## Project Structure

```text
app/          # Next.js App Router pages, layout, global styles, robots, sitemap
components/   # Modular UI components (Navbar, Hero background, sections, Footer)
content/      # Portfolio data stored in TypeScript (portfolio.ts)
lib/          # Shared utility functions
public/       # Static assets (certificates, resume, images)
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional, required for live EmailJS delivery):
   Create a `.env.local` file in the project root:
   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build the production bundle
- `npm run start` — Run the production server
- `npm run lint` — Run ESLint checks

## Contact

- **GitHub**: [github.com/karthiksrb](https://github.com/karthiksrb)
- **LinkedIn**: [linkedin.com/in/karthik-a-028493297](https://www.linkedin.com/in/karthik-a-028493297/)
- **Email**: karthikkathu456@gmail.com
