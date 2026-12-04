# BOA GARDEN website

Next.js (App Router) + TypeScript, exported as a static site. Live at https://boagarden.com.

## How deploys work
1. Push to `main`.
2. GitHub Actions (`.github/workflows/deploy.yml`) runs `npm run build` and puts the finished files from `out/` on the `deploy` branch.
3. Hostinger (hPanel → boagarden.com → Advanced → Git) deploys the `deploy` branch to `public_html`.

Never edit the `deploy` branch by hand; it is overwritten on every build.

## Project layout
```
app/                  one folder per page (route)
  page.tsx            Home: hero, pathways, gallery
  shine-club/         BOA Shine Club
  creator-studio/     BOA Creator Studio
  workshops/          Workshops
  shop/               BOA Shop
  our-story/          Our Story
  contact/            Contact
  layout.tsx          shared header, footer, fonts, SEO defaults
  globals.css         all styles
components/
  Header.tsx          menu (highlights the current page, mobile menu)
  Footer.tsx          footer + floating WhatsApp button
  EnquiryForm.tsx     contact form
  SiteBehaviour.tsx   dropdown closing, "coming soon" links
  sections/           the content of each page
lib/
  site.ts             email, phone, WhatsApp, social links: edit here
  forms.ts            form sending (Web3Forms, falls back to email app)
public/               images, favicon, .htaccess
```

## Local development
```
npm install
npm run dev      # http://localhost:3000
npm run build    # creates out/
```

## Contact form
Set a `WEB3FORMS_KEY` secret in GitHub (Settings → Secrets and variables → Actions) with a free key from https://web3forms.com.
Without it, the form opens the visitor's email app instead.
