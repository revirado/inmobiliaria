"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Propiedad, PropiedadPayload } from "@/types/propiedad";
import { propiedadesService } from "@/services/propiedades";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Loader2, Save, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

// Estado inicial vacío para el modo "Nueva Propiedad"
const initialState: PropiedadPayload = {
  titulo: "",
  descripcion: null,
  precio: 0,
  moneda: "USD",
  tipo: "departamento",
  operacion: "venta",
  direccion: null,
  ciudad: null,
  barrio: null,
  dormitorios: null,
  banos: null,
  superficie_total: null,
  superficie_cubierta: null,
  disponibilidad: "disponible",
  imagenes: null,
};

interface PropiedadFormProps {
  propiedad?: Propiedad; // Si viene este prop, estamos en modo edición
}

export function PropiedadForm({ propiedad }: PropiedadFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  // Si hay propiedad, la usamos para llenar el form. Si no, usamos el estado vacío.
  const [formData, setFormData] = useState<PropiedadPayload>(
    propiedad || initialState
  );

  // Manejador genérico para inputs y textareas
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value === "" ? null : value }));
  };

  // Manejador para números (superficies, ambientes)
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value === "" ? null : Number(value) }));
  };

  // Manejador para los Selects de shadcn
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (propiedad) {
        // Modo Edición
        await propiedadesService.actualizar(propiedad.id, formData);
        toast.success("Propiedad actualizada correctamente");
      } else {
        // Modo Creación
        await propiedadesService.crear(formData);
        toast.success("Propiedad creada correctamente");
      }
      router.push("/"); // Volvemos al dashboard
      router.refresh(); // Forzamos que Next.js refresque los datos del server component
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Ocurrió un error al guardar");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto">
      
      {/* --- Sección 1: Información Principal --- */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Información Principal</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Label htmlFor="titulo">Título</Label>
            <Input id="titulo" name="titulo" value={formData.titulo} onChange={handleChange} required />
          </div>
          
          <div>
            <Label htmlFor="precio">Precio</Label>
            <Input id="precio" name="precio" type="number" step="0.01" value={formData.precio} onChange={handleNumberChange} required />
          </div>
          
          <div>
            <Label>Moneda</Label>
            <Select value={formData.moneda} onValueChange={(v) => handleSelectChange("moneda", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD (Dólares)</SelectItem>
                <SelectItem value="ARS">ARS (Pesos)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Tipo de Propiedad</Label>
            <Select value={formData.tipo} onValueChange={(v) => handleSelectChange("tipo", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="departamento">Departamento</SelectItem>
                <SelectItem value="casa">Casa</SelectItem>
                <SelectItem value="terreno">Terreno</SelectItem>
                <SelectItem value="local">Local Comercial</SelectItem>
                <SelectItem value="galpon">Galpón</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Operación</Label>
            <Select value={formData.operacion} onValueChange={(v) => handleSelectChange("operacion", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="venta">Venta</SelectItem>
                <SelectItem value="alquiler">Alquiler</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      {/* --- Sección 2: Ubicación --- */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Ubicación</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3">
            <Label htmlFor="direccion">Dirección</Label>
            <Input id="direccion" name="direccion" value={formData.direccion || ""} onChange={handleChange} placeholder="Ej: Av. San Martín 450" />
          </div>
          <div>
            <Label htmlFor="ciudad">Ciudad</Label>
            <Input id="ciudad" name="ciudad" value={formData.ciudad || ""} onChange={handleChange} />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="barrio">Barrio</Label>
            <Input id="barrio" name="barrio" value={formData.barrio || ""} onChange={handleChange} />
          </div>
        </div>
      </div>

      <Separator />

      {/* --- Sección 3: Características --- */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Características</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="dormitorios">Dormitorios</Label>
            <Input id="dormitorios" name="dormitorios" type="number" value={formData.dormitorios ?? ""} onChange={handleNumberChange} placeholder="Ej: 3" />
          </div>
          <div>
            <Label htmlFor="banos">Baños</Label>
            <Input id="banos" name="banos" type="number" value={formData.banos ?? ""} onChange={handleNumberChange} placeholder="Ej: 2" />
          </div>
          <div>
            <Label htmlFor="superficie_total">Sup. Total (m²)</Label>
            <Input id="superficie_total" name="superficie_total" type="number" step="0.01" value={formData.superficie_total ?? ""} onChange={handleNumberChange} />
          </div>
          <div>
            <Label htmlFor="superficie_cubierta">Sup. Cubierta (m²)</Label>
            <Input id="superficie_cubierta" name="superficie_cubierta" type="number" step="0.01" value={formData.superficie_cubierta ?? ""} onChange={handleNumberChange} />
          </div>
        </div>
      </div>

      <Separator />

      {/* --- Sección 4: Descripción e Imágenes --- */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Detalles Adicionales</h2>
        
        <div>
          <Label htmlFor="disponibilidad">Disponibilidad</Label>
          <Select value={formData.disponibilidad} onValueChange={(v) => handleSelectChange("disponibilidad", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="disponible">Disponible</SelectItem>
              <SelectItem value="reservado">Reservado</SelectItem>
              <SelectItem value="vendido">Vendido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="descripcion">Descripción</Label>
          <Textarea id="descripcion" name="descripcion" rows={4} value={formData.descripcion || ""} onChange={handleChange} placeholder="Describe la propiedad..." />
        </div>

        <div>
          <Label htmlFor="imagenes">URLs de Imágenes</Label>
          <Textarea id="imagenes" name="imagenes" rows={2} value={formData.imagenes?.join(", ") || ""} onChange={(e) => {
            // Convertimos el texto separado por comas en un array de strings
            const value = e.target.value;
            setFormData((prev) => ({
              ...prev,
              imagenes: value === "" ? null : value.split(",").map(url => url.trim())
            }));
          }} placeholder="Pegá las URLs separadas por comas" />
          <p className="text-xs text-muted-foreground mt-1">Separá cada URL con una coma (,)</p>
        </div>
      </div>

      <Separator />

      {/* --- Botones de Acción --- */}
      <div className="flex justify-end gap-4 pb-10">
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Cancelar
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {propiedad ? "Guardar Cambios" : "Crear Propiedad"}
        </Button>
      </div>
    </form>
  );
}