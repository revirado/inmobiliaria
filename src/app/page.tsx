import { PropiedadesList } from "@/components/dashboard/propiedades-list";

export default function HomePage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Panel de Propiedades</h1>
        <p className="text-muted-foreground">Gestioná el inventario disponible de la inmobiliaria.</p>
      </div>
      
      <PropiedadesList />
    </>
  );
}