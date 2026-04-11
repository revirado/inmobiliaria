
//El componente compartido (El contenido en sí) que muestra el detalle de la propiedad, 
// usado tanto en el modal como en la página completa.
// Está en components para no tener que importar desde app/ y romper la regla 
// de "no imports entre carpetas de app/"

import { useState } from "react";
import { Propiedad } from "@/types/propiedad";
// import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, BedDouble, Bath, Maximize, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Share2, Check, Paperclip } from "lucide-react";
import { toast } from "sonner";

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
            {/* <div>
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
            </div> */}

            {/* Encabezado */}
            <div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold tracking-tight">{propiedad.titulo}</h2>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{propiedad.direccion}, {propiedad.barrio}, {propiedad.ciudad}</span>
                        </div>
                    </div>

                    {/* Contenedor de botones alineados */}
                    <div className="flex items-center gap-2">
                        {/* --- BOTÓN DE COMPARTIR (WEB SHARE API) - Solo visible en móvil --- */}
                        <div className="md:hidden">
                            <ShareButton propiedad={propiedad} />
                        </div>

                        {/* --- BOTÓN DE COPIAR LINK - Visible en todos los tamaños --- */}
                        <ClipboardShareButton propiedad={propiedad} />
                    </div>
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

// --- COMPONENTE DE COMPARTIR ---
function ShareButton({ propiedad }: { propiedad: Propiedad }) {
    const [copiado, setCopiado] = useState(false);

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "";
    const urlParaCompartir = `${baseUrl}/propiedades/${propiedad.id}`;

    const handleShare = async () => {
        const shareData = {
            title: propiedad.titulo,
            text: `Mirá esta propiedad: ${propiedad.titulo} - ${propiedad.moneda} ${propiedad.precio}`,
            url: urlParaCompartir,
        };

        // Si estamos en un navegador que soporta la Web Share API (Ej: Chrome en Android, Safari en iOS)
        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (error) {
                // Si el usuario cancela el menú, no pasa nada. Si falla por otra cosa, mostramos error.
                if (error instanceof Error && error.name !== "AbortError") {
                    toast.error("Error al intentar compartir");
                }
            }
        } else {
            // Fallback para computadoras de escritorio o navegadores antiguos: Copiar al portapapeles
            try {
                await navigator.clipboard.writeText(urlParaCompartir);
                setCopiado(true);
                toast.success("Link copiado al portapapeles");
                setTimeout(() => setCopiado(false), 2000); // Vuelve al estado normal a los 2 segundos
            } catch {
                toast.error("No se pudo copiar el link");
            }
        }
    };

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="w-fit flex items-center gap-2"
        >
            {copiado ? (
                <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-500">Copiado</span>
                </>
            ) : (
                <>
                    <Share2 className="h-4 w-4" />
                    Compartir
                </>
            )}
        </Button>
    );
}


// --- COMPONENTE COPIAR EN PORTAPAPELES ---
function ClipboardShareButton({ propiedad }: { propiedad: Propiedad }) {
    const [copiado, setCopiado] = useState(false);

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "";
    const urlParaCompartir = `${baseUrl}/propiedades/${propiedad.id}`;


    const handleShareClipboard = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // Prevenimos cualquier comportamiento raro del navegador móvil
        e.preventDefault();
        e.currentTarget.blur(); // Quitamos el foco del botón para evitar estados zombies en iOS

        try {
            // En HTTPS (Producción), esto funciona siempre.
            await navigator.clipboard.writeText(urlParaCompartir);

            setCopiado(true);
            toast.success("Link copiado al portapapeles");
        } catch (error) {
            // Fallback extremo para el 1% de los casos donde Clipboard API falla (ej. WebViews muy viejas)
            // Usamos el prompt nativo. En móviles abre el teclado con el texto ya seleccionado.
            const copiadoManual = window.prompt("Copiar link:", urlParaCompartir);

            if (copiadoManual !== null) {
                setCopiado(true);
                toast.success("Link copiado");
            }
        } finally {
            // Siempre reseteamos el estado del botón
            setTimeout(() => setCopiado(false), 2000);
        }
    };

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={handleShareClipboard}
            className="w-fit flex items-center gap-2"
        >
            {copiado ? (
                <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-500">Copiado al portapapeles</span>
                </>
            ) : (
                <>
                    <Paperclip className="h-4 w-4" />
                    Copiar Link
                </>
            )}
        </Button>
    );
}