import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "InmoGestion | Panel de Propiedades",
  description: "Sistema interno de gestión inmobiliaria",
};

// Recibimos children Y modal
export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-muted/40 min-h-screen`}>
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-14 items-center justify-between px-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              🏢 InmoGestion
            </Link>
            <Link href="/propiedades/nueva">
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Nueva Propiedad
              </Button>
            </Link>
          </div>
        </header>

        <main className="container mx-auto p-4 md:p-6">
          {children}
        </main>

        {/* El modal se renderiza por fuera del main, pero dentro del body */}
        {modal}

        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}