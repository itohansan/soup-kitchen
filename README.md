# Nigerian Soup Kitchen

A recipe site for eleven Nigerian soups, from Egusi and Ogbono to Gbegiri and Bitterleaf.

**Live demo:** https://soup-kitchen-21zf.vercel.app/

![The recipe grid, with category filters above cards for Egusi, Ogbono, Oha, Afang and Edikaikong soup](docs/screenshot.png)

## Features

- Filter recipes by category, such as draw soups or vegetable soups
- A page for each soup with ingredients, steps, cooking times, calories and the best swallows to serve with it
- Recipe grid that goes from one column on phones to five on wide screens
- Separate desktop and mobile navigation
- Blog, FAQ, About and Contact pages

## Built with

- Next.js 15 (App Router) and React 19
- Tailwind CSS
- Animate.css and React Awesome Reveal for animation

## How it's organised

All recipes live in `public/assets.js`. One dynamic route, `app/soups/[slug]/page.js`, renders every recipe page, so adding a soup means adding one entry to that file.

```
app/                  Pages and layout
app/soups/[slug]/     Recipe page
components/           Navigation, hero, recipe list, forms
public/assets.js      Recipe data
```

## Run it locally

You need Node.js.

```bash
git clone https://github.com/itohansan/soup-kitchen.git
cd soup-kitchen
npm install
npm run dev
```

Open http://localhost:3000.

## Known issues

- The newsletter and contact forms don't send anything yet.
- There are no automated tests.

## Credits

Food images are for demonstration only and belong to their owners.
