import { Propiedad } from "@/types/propiedad";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import Link from "next/link";

// Función auxiliar para formatear precios
function formatPrecio(precio: number, moneda: string) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: moneda === "USD" ? "USD" : "ARS",
    minimumFractionDigits: 0,
  }).format(precio);
}

// Colores según disponibilidad
const estadoStyles: Record<string, string> = {
  disponible: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
  reservado: "bg-amber-100 text-amber-800 hover:bg-amber-100",
  vendido: "bg-red-100 text-red-800 hover:bg-red-100",
};

// 1. Agregá el prop a la interfaz
interface PropiedadCardProps {
  propiedad: Propiedad;
  onVerDetalle: (propiedad: Propiedad) => void; // <-- NUEVO
}

export function PropiedadCard({ propiedad, onVerDetalle }: PropiedadCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      {/* Imagen o Placeholder */}
      <div className="relative h-48 w-full bg-muted flex items-center justify-center text-muted-foreground">
        {propiedad.imagenes && propiedad.imagenes.length > 0 ? (
          <img
            src={propiedad.imagenes[0]}
            alt={propiedad.titulo}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-4xl">🏠</span>
        )}
        {/* Badge de estado superpuesto */}
        <Badge
          className={`absolute top-2 right-2 capitalize ${estadoStyles[propiedad.disponibilidad] || ''}`}
        >
          {propiedad.disponibilidad}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-lg leading-tight line-clamp-1">{propiedad.titulo}</h3>
          <span className="font-bold text-lg text-primary whitespace-nowrap">
            {formatPrecio(propiedad.precio, propiedad.moneda)}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="h-4 w-4" />
          <span className="line-clamp-1">
            {propiedad.barrio ? `${propiedad.barrio}, ` : ""}{propiedad.ciudad || "Sin ubicación"}
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {propiedad.dormitorios !== null && (
            <div className="flex items-center gap-1">
              <BedDouble className="h-4 w-4" />
              <span>{propiedad.dormitorios}</span>
            </div>
          )}
          {propiedad.banos !== null && (
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{propiedad.banos}</span>
            </div>
          )}
          {propiedad.superficie_total !== null && (
            <div className="flex items-center gap-1">
              <Maximize className="h-4 w-4" />
              <span>{propiedad.superficie_total} m²</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t bg-muted/30 px-4 py-2 gap-2">
        {/* <Link href={`/propiedades/${propiedad.id}`} className="flex-1">
        </Link> */}
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onVerDetalle(propiedad)} // <-- DISPARA EL MODAL
        >
          Ver Detalle
        </Button>
        <Link href={`/propiedades/${propiedad.id}/editar`} className="flex-1">
          <Button variant="default" size="sm" className="w-full">
            Editar
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}