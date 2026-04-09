
// El "Slot" Paralelo (El contenedor del Modal) se encarga de mostrar este modal cuando no encuentra 
// uno específico para la ruta.

// Este es un modal genérico que se muestra cuando no se encuentra un modal específico para la ruta.
// Por ejemplo, si el usuario va a /@modal/propiedades/9999 y no existe la propiedad 9999, mostramos 
// este modal con un mensaje de error.

// export const metadata = {
//     title: "Modal no encontrado",
// };

export default function DefaultModal() {
    return null;
}