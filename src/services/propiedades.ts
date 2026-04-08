import { Propiedad, PropiedadPayload } from '@/types/propiedad';

// Usamos la ruta relativa. Next.js se encarga de resolverla a localhost:3000 en dev, 
// y a tu-dominio.com en producción. Sin variables de entorno, sin CORS.
const API_URL = '/api/propiedades';

// Función helper para no repetir la lógica de errores en cada llamada
async function manejarRespuesta(response: Response) {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Error desconocido' }));
        throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    return response.json();
}

export const propiedadesService = {
    // 1. LEER TODAS
    async obtenerTodas(): Promise<Propiedad[]> {
        const response = await fetch(API_URL);
        return manejarRespuesta(response);
    },

    // 2. LEER UNA (Necesaria para el formulario de edición)
    async obtenerPorId(id: number): Promise<Propiedad> {
        const response = await fetch(`${API_URL}/${id}`);
        return manejarRespuesta(response);
    },

    // 3. CREAR
    async crear(datos: PropiedadPayload): Promise<Propiedad> {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos),
        });
        return manejarRespuesta(response);
    },

    // 4. ACTUALIZAR
    async actualizar(id: number, datos: PropiedadPayload): Promise<Propiedad> {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos),
        });
        return manejarRespuesta(response);
    },

    // 5. ELIMINAR
    async eliminar(id: number): Promise<void> {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        // DELETE podría no devolver JSON, solo un status 200
        if (!response.ok) {
            throw new Error('Error al eliminar la propiedad');
        }
    },
};