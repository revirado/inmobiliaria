
//El componente compartido (El contenido en sí) que muestra el detalle de la propiedad, 
// usado tanto en el modal como en la página completa.
// Está en components para no tener que importar desde app/ y romper la regla 
// de "no imports entre carpetas de app/"

import { Propiedad } from "@/types/propiedad";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, BedDouble, Bath, Maximize, Tag } from "lucide-react";

function formatPrecio(precio: number, moneda: string) {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: moneda === "USD" ? "USD" : "ARS",
        minimumFractionDigits: 0,
    }).format(precio);
}

const estadoStyles: Record<string, string> = {
    disponible: "bg-emerald-100 text-emerald-800",
    reservado: "bg-amber-100 text-amber-800",
    vendido: "bg-red-100 text-red-800",
};

interface Props {
    propiedad: Propiedad;
}

export function PropiedadDetalle({ propiedad }: Props) {
    return (
        <div className="space-y-6">
            {/* Galería de imágenes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-lg overflow-hidden">
                {propiedad.imagenes && propiedad.imagenes.length > 0 ? (
                    propiedad.imagenes.map((img, i) => (
                        <img key={i} src={img} alt={`Imagen ${i + 1}`} className="w-full h-64 object-cover" />
                    ))
                ) : (
                    <div className="col-span-2 h-64 bg-muted flex items-center justify-center text-muted-foreground text-4xl rounded-lg">
                        🏠
                    </div>
                )}
            </div>

            {/* Encabezado */}
            <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h2 className="text-2xl font-bold tracking-tight">{propiedad.titulo}</h2>
                    <Badge className={`capitalize w-fit ${estadoStyles[propiedad.disponibilidad] || ''}`}>
                        {propiedad.disponibilidad}
                    </Badge>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{propiedad.direccion}, {propiedad.barrio}, {propiedad.ciudad}</span>
                </div>
            </div>

            <Separator />

            {/* Precio y Características rápidas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <Tag className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="font-bold text-lg">{formatPrecio(propiedad.precio, propiedad.moneda)}</p>
                    <p className="text-xs text-muted-foreground capitalize">{propiedad.operacion}</p>
                </div>
                {propiedad.dormitorios !== null && (
                    <div className="bg-muted/50 p-4 rounded-lg text-center">
                        <BedDouble className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                        <p className="font-bold text-lg">{propiedad.dormitorios}</p>
                        <p className="text-xs text-muted-foreground">Dormitorios</p>
                    </div>
                )}
                {propiedad.banos !== null && (
                    <div className="bg-muted/50 p-4 rounded-lg text-center">
                        <Bath className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                        <p className="font-bold text-lg">{propiedad.banos}</p>
                        <p className="text-xs text-muted-foreground">Baños</p>
                    </div>
                )}
                {propiedad.superficie_total !== null && (
                    <div className="bg-muted/50 p-4 rounded-lg text-center">
                        <Maximize className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                        <p className="font-bold text-lg">{propiedad.superficie_total} m²</p>
                        <p className="text-xs text-muted-foreground">Superficie</p>
                    </div>
                )}
            </div>

            <Separator />

            {/* Descripción */}
            <div>
                <h3 className="font-semibold mb-2">Descripción</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {propiedad.descripcion || "No hay descripción disponible para esta propiedad."}
                </p>
            </div>
        </div>
    );
}