# Himanshi International website (Astro + Framer Motion)

## Run
    npm install
    npm run dev       # downloads the photos first, then opens http://localhost:4321
    npm run build     # static site in dist/

## Before going live
1. src/config/site.js: real WhatsApp number, phone, email, address, hours, domain, map search text, social links.
2. src/data/stats.js: replace the two numbers marked "replace" with real figures.
3. src/data/team.js: add real names (and tell us if you want team photos wired in).
4. Look at every downloaded photo. To use your own, save it in src/assets/photos/ with the same name.
5. Check the text in src/data/ matches the services and countries you really offer.

## Where things are
    src/config/       business details
    src/data/         destinations, countries, visa types, home text, stats, team, photo list
    src/components/motion/   Framer Motion: HeroScene (plane), ProcessFlight, NationTabs, CountUp, FlyBy
    src/components/sections/ page sections
    src/pages/        one file per page
    src/styles/       global.css (colours, base) and scenes.css (motion components)
    public/flags/     country flags

## Deploy
Vercel / Netlify: build command `npm run build`, output folder `dist`.
Then submit /sitemap-index.xml in Google Search Console.
