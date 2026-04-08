This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`] using Neon for cloud DB. By Ariel.

## Getting Started

First, copy the connection string that Neon shows you.

```bash
postgresql://neondb_owner:xxxxxxxxxxxx@ep-morado-rain-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

Second, make sure create the table on SQL Editor Tab, on the Neon dashboard, for this project.

```bash
CREATE TABLE propiedades (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  descripcion TEXT,
  precio NUMERIC(12, 2) NOT NULL,
  moneda VARCHAR(10) DEFAULT 'USD',
  tipo VARCHAR(50) NOT NULL,
  operacion VARCHAR(20) NOT NULL,
  direccion VARCHAR(300),
  ciudad VARCHAR(100),
  barrio VARCHAR(100),
  dormitorios INT,
  banos INT,
  superficie_total NUMERIC(10, 2),
  superficie_cubierta NUMERIC(10, 2),
  disponibilidad VARCHAR(20) DEFAULT 'disponible',
  imagenes TEXT[],
  creado_en TIMESTAMPTZ DEFAULT NOW(),
  actualizado_en TIMESTAMPTZ DEFAULT NOW()
);
```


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


## Test Services Layer

Get Property with ID: 1 on "/api/propiedades/1"

```bash
curl -s http://localhost:3000/api/propiedades/1 | jq
```