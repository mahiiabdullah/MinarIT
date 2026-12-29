<div align="center">
  <img src="public/logo.svg" alt="Minar Agency Logo" width="120" height="120" />
  <h1>Minar Agency — AI-Powered Business Automation</h1>
  <p><strong>Next-generation business operating systems, intelligent automation, and custom AI software.</strong></p>

  <p>
    <a href="#-features"><img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" alt="Next.js 14" /></a>
    <a href="#-features"><img src="https://img.shields.io/badge/TypeScript-Strict-blue?style=for-the-badge&logo=typescript" alt="TypeScript" /></a>
    <a href="#-features"><img src="https://img.shields.io/badge/TailwindCSS-v3-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" /></a>
    <a href="#-features"><img src="https://img.shields.io/badge/Framer_Motion-Animated-FF0055?style=for-the-badge&logo=framer" alt="Framer Motion" /></a>
  </p>
</div>

---

## 🚀 Overview

This repository contains the Minar Agency website: a responsive marketing and lead-generation site for a business automation agency in Bangladesh. It presents the services and case studies, estimates the cost of manual work with an AI calculator, and lets businesses get in touch.

It is built with the Next.js 14 App Router, strict TypeScript, Tailwind CSS and Framer Motion.

---

## ✨ Features

- **Home page:** hero, problem and solution, calculator, featured work and a contact section.
- **AI cost calculator:** estimates the hours a business loses to manual work each week, using Google Gemini.
- **Case studies:** a listing page plus a statically generated page for each study.
- **Services and contact pages:** the contact page also links to WhatsApp and email.
- **SEO:** page metadata, a social preview image, `sitemap.xml` and `robots.txt`.
- **Security headers:** set for every route in `next.config.mjs`.

### Pages and API routes

| Route | Purpose |
|-------|---------|
| `/` | Home page |
| `/services` | List of services |
| `/case-studies` | All case studies |
| `/case-studies/[slug]` | One case study |
| `/contact` | Contact form and direct contact details |
| `POST /api/calculator` | Returns the calculator estimate from Gemini |
| `POST /api/contact` | Validates a contact form submission and emails it through Resend |

---

## 🏗️ Project Structure

```text
MinarIT/
├── docs/                 # Code standards, architecture, Git workflow, onboarding
├── public/               # Logo, social preview image, touch icon
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # calculator and contact endpoints
│   │   ├── case-studies/ # Listing and [slug] pages
│   │   ├── contact/
│   │   ├── services/
│   │   ├── layout.tsx    # Root layout, fonts and site metadata
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/       # Navbar and Footer
│   │   └── sections/     # Page sections (Hero, Calculator, FeaturedWork, etc.)
│   ├── constants/        # site.ts: contact details, navigation, services, case studies
│   ├── lib/validations/  # Zod schemas
│   └── types/            # Shared API types
├── .eslintrc.json
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

To change contact details, navigation links, services or case studies, edit `src/constants/site.ts`.

---

## 🛠️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/mahiiabdullah/MinarIT.git
cd MinarIT
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=sender@your-verified-domain.com
RESEND_TO_EMAIL=where-enquiries-go@example.com
```

- **Calculator:** needs `GEMINI_API_KEY` and shows an error without it.
- **Contact form:** needs all three `RESEND_` variables in production and shows an error without them. In development, submissions are logged to the console instead. `RESEND_FROM_EMAIL` must use a domain verified in Resend.

The rest of the site runs without any environment variables.

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

| Command | What it does |
|---------|--------------|
| `npm run build` | Type-checks and builds for production |
| `npm run start` | Serves the production build |
| `npm run type-check` | Runs TypeScript without building |
| `npm run lint:check` | Runs ESLint |
| `npm run lint` | Runs ESLint and fixes what it can |

---

## 🗺️ Roadmap

- **Client portal:** a login area where clients can see their systems and results.
- **CMS:** move case studies out of `src/constants/site.ts` into a headless CMS.

---

<div align="center">
  <p>Built by Minar Agency Team.</p>
</div>
