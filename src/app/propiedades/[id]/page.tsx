"use client";

// La ruta normal (Página completa para links externos)
// Si alguien entra directo por un link de WhatsApp, cae aquí. Desde el dashboard, los 
// links abren el modal (ver page.tsx en @modal/propiedades/[id]).

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Propiedad } from "@/types/propiedad";
import { propiedadesService } from "@/services/propiedades";
import { PropiedadDetalle } from "@/components/dashboard/propiedad-detalle";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function PropiedadPage() {
    const params = useParams();
    const id = Number(params.id);
    const [propiedad, setPropiedad] = useState<Propiedad | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const cargar = async () => {
            try {
                const data = await propiedadesService.obtenerPorId(id);
                setPropiedad(data);
            } catch {
                setPropiedad(null);
            } finally {
                setIsLoading(false);
            }
        };
        if (!isNaN(id)) cargar();
    }, [id]);

    if (isLoading) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    if (!propiedad) return <div className="text-center py-20 text-destructive">Propiedad no encontrada.</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <Link href="/">
                <Button variant="ghost" className="mb-6">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Volver al panel
                </Button>
            </Link>
            <PropiedadDetalle propiedad={propiedad} />
        </div>
    );
}