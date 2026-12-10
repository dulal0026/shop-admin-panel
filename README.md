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

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Product catalog

Open `/admin/products` to create, edit, duplicate, activate, deactivate, or delete products. The catalog is saved in the current browser under `tree-shop-products-v1`. If storage fills up, changes remain available in the current admin session and a warning explains how to free space. Uploading smaller images helps because embedded image data counts toward the browser's storage quota. Open tabs hold separate in-memory snapshots, so editing the same catalog in multiple tabs can overwrite an earlier tab's saved changes.

**Reset Catalog** replaces the current and saved catalog with the original sample products after confirmation.

The catalog filters and sorts matching products before splitting them into pages. Grid and list share the same page and page size. Refreshing the browser resets pagination to page 1 with 10 products per page. Returning from a separate create or edit route may also reset those settings if Next.js remounts the catalog view.

Grid and list share product selection across pages. **Select current page** changes only the visible page, and **Select all matching products** includes the products matching the current filters at the time you select them. Changing filters, resetting the catalog, and refreshing clear selection. Returning from a separate create or edit route may also clear it if the catalog view remounts.

Dirty forms confirm **Cancel** and **Back to Products**. Refreshing or closing a dirty form uses the browser's built-in prompt, which can require prior interaction with the page. Other App Router navigation, including sidebar links and same-document browser Back and Forward, can leave the form without a prompt.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
