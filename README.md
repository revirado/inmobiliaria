This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`]

## Getting Started

First, make sure Neon DB has been setted fot this project

Then, run the development server:

```bash
npm run dev
```

Congif DATABASE_URL on .env file

Test Neon connection

```bash
curl http://localhost:3000/api/propiedades
```

Or you can open [http://localhost:3000/api/propiedades](http://localhost:3000/api/propiedades) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Neon

To learn more about Neon, take a look at the following resources:

- [Neon Dashboard](console.neon.tech) - Dashboard to create and config your cloud DB.
- [Register on Neon](https://neon.tech) - official Neon site.



## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
