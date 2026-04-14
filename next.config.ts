/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        // La URL limpia que quieres usar
        source: '/presupuesto',
        // Donde está realmente el archivo
        destination: '/presupuesto.html',
      },
    ];
  },
};

export default nextConfig;