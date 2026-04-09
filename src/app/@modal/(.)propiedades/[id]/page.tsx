"use client";

// La Ruta Interceptada (El Modal en sí) 
// Modal para mostrar el detalle de una propiedad sin salir del dashboard. 
// Se accede desde el listado o el detalle, y tiene un botón para editar que lleva a 
// la página de edición normal.
// El punto . en (.)propiedades es la clave. Le dice a Next.js: "Si el usuario navega 
// a propiedades/[id] estando en el dashboard, interceptá esa navegación y mostrá esto en su lugar".

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Propiedad } from "@/types/propiedad";
import { propiedadesService } from "@/services/propiedades";
import { PropiedadDetalle } from "@/components/dashboard/propiedad-detalle";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

export default function PropiedadModalPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  
  const [propiedad, setPropiedad] = useState<Propiedad | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await propiedadesService.obtenerPorId(id);
        setPropiedad(data);
      } catch {
        router.push("/"); // Si falla, lo mandamos al dashboard
      } finally {
        setIsLoading(false);
      }
    };
    if (!isNaN(id)) cargar();
  }, [id, router]);

  // Manejador para cuando el usuario hace click fuera del modal o apreta Escape
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      router.back(); // Cerramos el modal volviendo atrás en el historial
    }
  };

  return (
    <Dialog open={true} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {/* DialogTitle es requerido por accesibilidad, pero lo ocultamos visualmente 
            porque nuestro componente ya tiene un título <h2> */}
        <DialogTitle className="sr-only">Detalle de propiedad</DialogTitle>
        
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : propiedad ? (
          <div className="p-6">
            <PropiedadDetalle propiedad={propiedad} />
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}