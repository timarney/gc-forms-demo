This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started with the test app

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

## Example form

The home page renders [templates/form.json](templates/form.json). Replace that
file with another GC Forms template and rebuild; no code changes are needed for
templates supported by the installed component package. Templates are assumed
to be valid exports from GC Forms.
GC Forms components provide group navigation and conditional visibility using
React `Activity` internally;
`@gcforms/core` validates the current group and the full form on submission.
The component package's React adapter connects those components without Formik.
The example runs in English and displays submitted values as formatted JSON
without sending or saving responses. Uploaded file content is an `ArrayBuffer`,
which `JSON.stringify` displays as `{}`. The component package's core and types
dependencies are temporarily overridden to published
versions in [pnpm-workspace.yaml](pnpm-workspace.yaml).

To reuse the form, copy [app/example-form.tsx](app/example-form.tsx),
[app/form-pages.tsx](app/form-pages.tsx) and [app/form-helpers.ts](app/form-helpers.ts),
provide a `PublicFormRecord`,
and include the GC Forms styles and Tailwind sources in [styles/app.css](styles/app.css).

Run `pnpm test` with Node.js 22.18 or newer to test the form helpers.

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
