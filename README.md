# Saqib Javaid: Frontend Developer Portfolio

React + Vite, plain CSS, GSAP (hero entrance), Lucide icons, EmailJS.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview
```

## Edit your info
Everything lives in `src/data/siteData.js` (name, intro, About text, skills, projects, links, WhatsApp).

## Images
Photos and screenshots live in `public/` as `.webp` (about 200 KB in total).
To add a project screenshot: crop it to roughly 16:10, save it as `.webp` (e.g. with squoosh.app, width about 960px), put it in `public/`, then set `image: '/name.webp'` in `siteData.js`.
Your profile photo is `public/profile.webp` (4:5 ratio, about 640x800).


## Contact form (EmailJS)
1. Create a free account at emailjs.com, add an Email Service and a Template.
2. Template variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`.
3. Copy `.env.example` to `.env` and fill in the Service ID, Template ID and Public Key.
4. On Vercel, add the same three variables in Project Settings > Environment Variables.

## Structure
```
src/
  components/   Navbar, Hero, About, Skills, Projects, ProjectCard, Contact, Footer,
                ScrollTop, SocialLinks, WhatsAppIcon, Background
  hooks/        useReveal (scroll reveal), useActiveSection (nav highlight)
  data/         siteData.js
  styles/       global.css (mobile-first: 576 / 768 / 992 / 1400)
```

## Optional cleanup
Font Awesome is no longer used (the WhatsApp icon is now an inline SVG). To remove the unused packages:
```bash
npm uninstall @fortawesome/fontawesome-svg-core @fortawesome/react-fontawesome
```
