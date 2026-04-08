"use client";

import { useEffect, useState, useMemo } from "react";
import { Propiedad } from "@/types/propiedad";
import { propiedadesService } from "@/services/propiedades";
import { PropiedadCard } from "./propiedad-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Search, Building2 } from "lucide-react";

export function PropiedadesList() {
  const [propiedades, setPropiedades] = useState<Propiedad[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Estados para los filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroOperacion, setFiltroOperacion] = useState("todos");
  const [filtroDisponibilidad, setFiltroDisponibilidad] = useState("todos");

  // 1. Obtener datos de la API una sola vez al montar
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

  // 2. Filtrado 100% en el cliente (en memoria)
  const propiedadesFiltradas = useMemo(() => {
    return propiedades.filter((p) => {
      // Filtro de búsqueda textual
      const matchSearch =
        searchTerm === "" ||
        p.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.direccion && p.direccion.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.barrio && p.barrio.toLowerCase().includes(searchTerm.toLowerCase()));

      // Filtros de select
      const matchTipo = filtroTipo === "todos" || p.tipo === filtroTipo;
      const matchOp = filtroOperacion === "todos" || p.operacion === filtroOperacion;
      const matchDisp = filtroDisponibilidad === "todos" || p.disponibilidad === filtroDisponibilidad;

      return matchSearch && matchTipo && matchOp && matchDisp;
    });
  }, [propiedades, searchTerm, filtroTipo, filtroOperacion, filtroDisponibilidad]);

  // UI de carga
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <p>Cargando propiedades...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Barra de Filtros */}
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

      {/* Contador de resultados */}
      <p className="text-sm text-muted-foreground">
        Mostrando {propiedadesFiltradas.length} de {propiedades.length} propiedades
      </p>

      {/* Grid de Tarjetas o Estado Vacío */}
      {propiedadesFiltradas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propiedadesFiltradas.map((prop) => (
            <PropiedadCard key={prop.id} propiedad={prop} />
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
  );
}