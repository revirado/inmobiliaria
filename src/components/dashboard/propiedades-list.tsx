"use client";

import { useEffect, useState, useMemo } from "react";
import { Propiedad } from "@/types/propiedad";
import { propiedadesService } from "@/services/propiedades";
import { PropiedadCard } from "./propiedad-card";
import { PropiedadDetalle } from "./propiedad-detalle";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Search, Building2 } from "lucide-react";

export function PropiedadesList() {
  const [propiedades, setPropiedades] = useState<Propiedad[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Estado del Modal
  const [propiedadSeleccionada, setPropiedadSeleccionada] = useState<Propiedad | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Estados para los filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroOperacion, setFiltroOperacion] = useState("todos");
  const [filtroDisponibilidad, setFiltroDisponibilidad] = useState("todos");

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const data = await propiedadesService.obtenerTodas();
        setPropiedades(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    cargarDatos();
  }, []);

  const propiedadesFiltradas = useMemo(() => {
    return propiedades.filter((p) => {
      const matchSearch =
        searchTerm === "" ||
        p.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.direccion && p.direccion.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.barrio && p.barrio.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchTipo = filtroTipo === "todos" || p.tipo === filtroTipo;
      const matchOp = filtroOperacion === "todos" || p.operacion === filtroOperacion;
      const matchDisp = filtroDisponibilidad === "todos" || p.disponibilidad === filtroDisponibilidad;

      return matchSearch && matchTipo && matchOp && matchDisp;
    });
  }, [propiedades, searchTerm, filtroTipo, filtroOperacion, filtroDisponibilidad]);

  // Función que recibe la tarjeta
  const abrirModal = (propiedad: Propiedad) => {
    setPropiedadSeleccionada(propiedad);
    setModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <p>Cargando propiedades...</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Barra de Filtros (Sigue igual) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-background rounded-lg border shadow-sm">
          <div className="relative md:col-span-4 lg:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por título, dirección..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filtroTipo} onValueChange={setFiltroTipo}>
            <SelectTrigger><SelectValue placeholder="Tipo" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los tipos</SelectItem>
              <SelectItem value="departamento">Departamento</SelectItem>
              <SelectItem value="casa">Casa</SelectItem>
              <SelectItem value="terreno">Terreno</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filtroOperacion} onValueChange={setFiltroOperacion}>
            <SelectTrigger><SelectValue placeholder="Operación" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas las operaciones</SelectItem>
              <SelectItem value="venta">Venta</SelectItem>
              <SelectItem value="alquiler">Alquiler</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filtroDisponibilidad} onValueChange={setFiltroDisponibilidad}>
            <SelectTrigger><SelectValue placeholder="Disponibilidad" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Cualquier estado</SelectItem>
              <SelectItem value="disponible">Disponible</SelectItem>
              <SelectItem value="reservado">Reservado</SelectItem>
              <SelectItem value="vendido">Vendido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <p className="text-sm text-muted-foreground">
          Mostrando {propiedadesFiltradas.length} de {propiedades.length} propiedades
        </p>

        {/* Grid de Tarjetas */}
        {propiedadesFiltradas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {propiedadesFiltradas.map((prop) => (
              // Le pasamos la función abrirModal como prop
              <PropiedadCard key={prop.id} propiedad={prop} onVerDetalle={abrirModal} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground border-2 border-dashed rounded-lg">
            <Building2 className="h-12 w-12 mb-4 stroke-1" />
            <h3 className="font-semibold text-lg mb-1">Sin resultados</h3>
            <p>No se encontraron propiedades con los filtros aplicados.</p>
          </div>
        )}
      </div>

      {/* El Modal, fuera del flujo principal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        {/*
          Aseguramos que el contenedor tenga una transición suave 
          (shadcn ya lo trae, pero explicitamos duration-200 para asegurarlo) 
        */}
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 duration-200">
          <DialogTitle className="sr-only">Detalle de propiedad</DialogTitle>

          {propiedadSeleccionada && (
            /* 
              zoom-in-95: Empieza al 95% de su tamaño y crece al 100%
              fade-in-0: Empieza invisible (opacidad 0) y aparece
              duration-300: La animación dura 300ms (notable pero no lenta)
              delay-100: Espera 100ms antes de empezar
            */
            <div className="p-6 animate-in zoom-in-95 fade-in-0 duration-300 delay-300">
              <PropiedadDetalle propiedad={propiedadSeleccionada} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}