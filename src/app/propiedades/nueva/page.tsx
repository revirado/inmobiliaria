import { PropiedadForm } from "@/components/propiedades/propiedad-form";

export default function NuevaPropiedadPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Nueva Propiedad</h1>
        <p className="text-muted-foreground">Completá los datos para dar de alta una nueva propiedad al sistema.</p>
      </div>
      <PropiedadForm />
    </>
  );
}