"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Propiedad } from "@/types/propiedad";
import { propiedadesService } from "@/services/propiedades";
import { PropiedadForm } from "@/components/propiedades/propiedad-form";
import { Loader2 } from "lucide-react";

export default function EditarPropiedadPage() {
  const params = useParams();
  const id = Number(params.id);
  const [propiedad, setPropiedad] = useState<Propiedad | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cargarPropiedad = async () => {
      try {
        const data = await propiedadesService.obtenerPorId(id);
        setPropiedad(data);
      } catch (err) {
        setError("No se pudo encontrar la propiedad.");
      } finally {
        setIsLoading(false);
      }
    };
    
    if (!isNaN(id)) cargarPropiedad();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !propiedad) {
    return (
      <div className="text-center py-20 text-destructive font-medium">
        {error || "Propiedad no encontrada."}
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Editar Propiedad</h1>
        <p className="text-muted-foreground">Modificá los datos de la propiedad: <span className="font-medium text-foreground">{propiedad.titulo}</span></p>
      </div>
      <PropiedadForm propiedad={propiedad} />
    </>
  );
}