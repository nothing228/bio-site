# Bio Site — Developer Portfolio

A modern, mobile-first biography website for a software developer built with React, Vite, SCSS, and Framer Motion.

## Features

- **3 pages**: Home (hero + Typed.js), Biography (scroll timeline), Contact (form + projects)
- **Dark / light theme** with `localStorage` persistence
- **English / Russian** language switcher with `localStorage` persistence
- **Mobile burger menu** with overlay drawer (closes on navigation)
- **Bottom navigation** on mobile
- **Parallax hero** (reduced/disabled on mobile)
- **Page transitions** via Framer Motion
- **Back to top** animated button
- **Touch-friendly** 44px+ tap targets, hover only on fine pointers

## Tech Stack

- React 18 + Vite
- JavaScript (no TypeScript)
- SCSS (modular, mobile-first)
- Framer Motion
- React Router DOM
- Typed.js

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
cd bio-site
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Responsive Breakpoints

| Breakpoint | Range        |
|------------|--------------|
| Mobile     | 320px–767px  |
| Tablet     | 768px–1023px |
| Desktop    | 1024px+      |

Test at **375px** (phone), **768px** (tablet), and **1280px** (desktop).

## Project Structure

```
bio-site/
├── src/
│   ├── components/   # Header, Footer, Timeline, etc.
│   ├── contexts/     # Theme & Language
│   ├── hooks/        # useMediaQuery, useTouchDevice
│   ├── locales/      # en.json, ru.json
│   ├── pages/        # Home, Biography, Contact
│   └── styles/       # SCSS variables & mixins
```

## Customization

- Edit copy in `src/locales/en.json` and `src/locales/ru.json`
- Update timeline and projects in locale files
- Adjust colors in `src/styles/_variables.scss`
- Change developer name in `Home.jsx`, `Header.jsx`, and `Footer.jsx`

## License

MIT
