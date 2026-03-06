# websitebuilderindarjeeling

Premium static website project for a local digital studio serving Darjeeling, Sikkim, and Siliguri. The site is built with HTML, compiled Tailwind CSS, vanilla JavaScript, and Supabase for lead capture. It is ready to deploy on GitHub and Vercel as a static project.

## Project structure

```text
websitebuilderindarjeeling/
  index.html
  projects/
    homestay-demo.html
    restaurant-demo.html
    rental-demo.html
  assets/
    favicon.svg
    homestay-concept.svg
    rental-concept.svg
    restaurant-concept.svg
    styles.css
    tailwind.css
  script.js
  supabase.js
  package.json
  package-lock.json
  README.md
```

## Local preview

The site is fully static, so you can preview it by opening `index.html` directly in a browser. If you edit the Tailwind source file, rebuild the compiled CSS before previewing changes:

```bash
npm install
npm run build:css
```

## Git setup

```bash
cd <project-folder>
git init
git add .
git commit -m "Initial websitebuilderindarjeeling site"
```

## GitHub push

Create a new GitHub repository first, then connect and push:

```bash
git branch -M main
git remote add origin https://github.com/ripplewave2025/websiteautomationforgorkhalandbusiness.git
git push -u origin main
```

## Vercel deployment

This project does not require a build step on Vercel because the compiled CSS is already committed.

1. Push the repository to GitHub.
2. Go to [Vercel](https://vercel.com/new).
3. Import the GitHub repository.
4. Keep the framework setting as `Other`.
5. Leave the build command empty.
6. Leave the output directory empty.
7. Deploy.

If you update Tailwind classes later, run `npm run build:css` before pushing again so `assets/styles.css` stays current.

## Supabase configuration

1. Create a Supabase project.
2. In the SQL editor, create the `leads` table:

```sql
create table public.leads (
  id bigint generated always as identity primary key,
  name text not null,
  business text not null,
  phone text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
```

3. Enable Row Level Security and allow anonymous inserts:

```sql
alter table public.leads enable row level security;

create policy "Allow public lead inserts"
on public.leads
for insert
to anon
with check (true);
```

4. Open `supabase.js` and replace these placeholders:

```js
const SUPABASE_URL = "https://YOUR_PROJECT_ID.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_PUBLIC_ANON_KEY";
```

5. Update the placeholder contact links inside:

- `index.html`
- `projects/homestay-demo.html`
- `projects/restaurant-demo.html`
- `projects/rental-demo.html`

Replace the placeholder WhatsApp number, Instagram URL, and email address with the real studio details.

## Tailwind workflow

The project uses the Tailwind CLI to compile `assets/tailwind.css` into `assets/styles.css`.

```bash
npm install
npm run build:css
```

For active editing:

```bash
npm run dev:css
```

## How to duplicate this project for new client sites

This repo is intentionally structured so you can reuse it as a sales template and as a production starter for client work.

1. Duplicate the project folder and rename it for the client.
2. Replace the business name, description, WhatsApp link, email, and location details.
3. Swap the SVG placeholders in `assets/` with real photos or client visuals.
4. Use one of the demo pages in `projects/` as the starting layout for the client website.
5. Update the hero copy, services, gallery, and CTA sections for that business.
6. Keep `script.js` and `supabase.js` as the shared interaction and lead-capture layer.
7. Rebuild CSS with `npm run build:css` if you changed Tailwind classes.
8. Deploy the new client site to its own GitHub repo and Vercel project.

Fastest duplication path:

- Use `projects/homestay-demo.html` for hotels and homestays.
- Use `projects/restaurant-demo.html` for food businesses and cafes.
- Use `projects/rental-demo.html` for inventory or rental businesses.

## How this helps monetization

Use the studio homepage to sell the service, and use the demo pages as live proof when you pitch local businesses. The easiest commercial model is outcome-based:

- Launch Website: for businesses with weak or no website presence.
- Brand Reset: for businesses that look inconsistent across Instagram, Google Maps, and offline print.
- Automation Layer: for businesses that lose leads because follow-up is manual.

The sales angle is simple: show the relevant concept page first, then offer to customize and launch a version for their actual business.

## Suggested customization checklist

- Replace all placeholder contact links.
- Add real business photography where possible.
- Rewrite meta descriptions for SEO per business.
- Add Google Maps links for the live client location.
- Add booking links or payment links if the client uses them.
- Connect the lead form to the correct Supabase project.

## Reference docs

- [Tailwind CSS CLI installation](https://tailwindcss.com/docs/installation/tailwind-cli)
- [Supabase JavaScript insert reference](https://supabase.com/docs/reference/javascript/insert)
- [Supabase Row Level Security guide](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Vercel Git deployment docs](https://vercel.com/docs/deployments/git/vercel-for-github)
