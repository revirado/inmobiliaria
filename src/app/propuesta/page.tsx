import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check } from "lucide-react";
import Link from "next/link";

export default function PresupuestoPage() {
  return (
    <div className="max-w-5xl mx-auto py-10">
      {/* Encabezado */}
      <div className="text-center mb-10 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Propuesta Comercial</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Solución integral de digitalización para la gestión inmobiliaria. 
          Elegí el modelo que mejor se adapte a la estrategia de tu empresa.
        </p>
      </div>

      {/* Grid de Precios */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* OPCIÓN 1: Desarrollo Continuo */}
        <Card className="flex flex-col">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Desarrollo Continuo</CardTitle>
            <CardDescription>Mejoras constantes y soporte técnico mensual.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="text-center">
              <span className="text-4xl font-bold">$XXX</span>
              <span className="text-muted-foreground"> /mes</span>
            </div>
            <Separator />
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" /> Hosting y dominio incluidos.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" /> Desarrollo de nuevas features a demanda.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" /> Soporte técnico prioritario.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" /> Flexibilidad total sin inversión inicial fuerte.</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">Consultar por este plan</Button>
          </CardFooter>
        </Card>

        {/* OPCIÓN 2: Producto Terminado (La destacada) */}
        <Card className="flex flex-col border-2 border-primary shadow-lg relative">
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 px-3" variant="default">
            Más Elegido
          </Badge>
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Producto Terminado</CardTitle>
            <CardDescription>Sistema 100% funcional, llave en mano.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="text-center">
              <span className="text-4xl font-bold">$X.XXX</span>
              <span className="text-muted-foreground text-sm block">Pago único</span>
            </div>
            <Separator />
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> Código fuente propiedad del cliente.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> Sistema actual (CRUD, filtros, modales).</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> <strong>Incluye 1 año de Hosting y Dominio.</strong></li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> Capacitación al equipo de vendedores.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> Sin gastos mensuales de desarrollo.</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Acepto esta propuesta</Button>
          </CardFooter>
        </Card>

        {/* OPCIÓN 3: Asociación / Escalamiento */}
        <Card className="flex flex-col bg-muted/30">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Asociación Estratégica</CardTitle>
            <CardDescription>Convierte el sistema en un negocio propio.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="text-center">
              <span className="text-4xl font-bold">Custom</span>
            </div>
            <Separator />
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" /> Modelo White-Label (Tu marca).</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" /> Infraestructura escalable para terceros.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" /> Módulo de cobro y gestión de suscriptores.</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" /> Reparto de ganancias por licenciamiento.</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" className="w-full">Agendar reunión</Button>
          </CardFooter>
        </Card>

      </div>

      {/* Notas adicionales abajo */}
      <div className="mt-10 p-4 bg-muted rounded-lg text-sm text-muted-foreground">
        <p className="font-medium text-foreground mb-1">Nota sobre costos fijos (Opción Terminado):</p>
        <p>El pago único incluye el desarrollo integral del sistema actual y la configuración inicial. El costo de dominio (~$15/año) y hosting (~$10/mes) están cubiertos por nuestro equipo durante los primeros 12 meses. A partir del segundo año, esos costos fijos pasan a ser asumidos por la empresa (menos de $150 USD anuales totales).</p>
      </div>

      {/* Botón para volver (oculto en la propuesta real, pero útil para ti ahora) */}
      <div className="mt-8 text-center">
        <Link href="/" className="text-sm text-muted-foreground hover:underline">
          ← Volver al sistema
        </Link>
      </div>
    </div>
  );
}