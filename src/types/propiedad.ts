// La interfaz que nos devuelve la API (con id y fechas)
export interface Propiedad {
    id: number;
    titulo: string;
    descripcion: string | null;
    precio: number;
    moneda: string;
    tipo: string;
    operacion: string;
    direccion: string | null;
    ciudad: string | null;
    barrio: string | null;
    dormitorios: number | null;
    banos: number | null;
    superficie_total: number | null;
    superficie_cubierta: number | null;
    disponibilidad: string;
    imagenes: string[] | null;
    creado_en: string;
    actualizado_en: string;
}

// El tipo de datos que enviamos AL formulario o A la API al crear/editar.
// Usamos Omit para sacar lo que no necesita el usuario proporcionar (id y timestamps)
export type PropiedadPayload = Omit<Propiedad, 'id' | 'creado_en' | 'actualizado_en'>;