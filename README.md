This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Use Node.js 22. If you use [nvm](https://github.com/nvm-sh/nvm), select the
project's version before starting the server:

```bash
nvm install
nvm use
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The site defaults to light mode and remembers a visitor's theme selection.

The GitHub contribution calendar reads the public calendar for
`content.github_username` from GitHub and refreshes it hourly. It shows an
unavailable message if GitHub cannot be reached or changes its calendar markup.

Experience technology badges reuse the icons configured for matching skills;
other technologies use a mapped icon or a generic code icon. Skill `icon`
values support Devicon classes and the Lucide names in
`src/components/skill-icon.tsx`.

Edit `content.selected_work` in `public/data/site-content.json` to add, remove,
reorder, or update the featured cards. Each card has a unique `id`, `category`,
`title`, `description`, and `tags`. The complete project list is maintained
separately under `content.projects`.

### Development build output

The development server uses `.next-dev`, while production builds use `.next`.
This keeps a production build from overwriting files used by a running
development server. If development output becomes stale or you see a Webpack
module error, stop all development servers for this project, remove the
development output directory, and restart the server:

```bash
rm -rf .next-dev
npm run dev
```

### Node.js 25 localStorage error

The version of Next.js used by this project can fail during development on
Node.js 25 with `localStorage.getItem is not a function`. Switch to Node.js 22
and restart the development server. As a temporary workaround on Node.js 25,
disable Node's Web Storage API for the server process:

```bash
NODE_OPTIONS=--no-webstorage npm run dev
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
