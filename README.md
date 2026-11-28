This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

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

Open [http://localhost:3123](http://localhost:3123) with your browser to see the landing page. The main project API runs separately at `http://localhost:3000`.

## Tray Windows API

The landing page is a UI project. License verification, release metadata, activation, and account data are handled by the main project API.

- Local development defaults to `http://localhost:3000`.
- For deployments, set `NEXT_PUBLIC_TRAY_WINDOWS_API_ORIGIN` to the main API origin when building the landing page.
- Configure `TRAY_WINDOWS_LANDING_ORIGINS` on the main project with this landing page's exact origin to allow browser requests.
- Set `NEXT_PUBLIC_GITHUB_REPO` on the main project to `owner/repository` when building/deploying it to enable release metadata. Without it, the release endpoint returns HTTP 502 and the download button remains disabled.
- Dashboard and contact links are built from the same API origin; no separate dashboard/contact URL settings are needed.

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
