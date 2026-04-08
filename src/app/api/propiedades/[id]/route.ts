import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';

// Como es una ruta dinámica, Next.js nos pasa los parámetros de la URL aquí

// Obtener una propiedad por ID
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params; // <-- Desestructurar con await
        const idNum = parseInt(id, 10);

        console.log('>>ID recibido en GET /api/propiedades/[id]:', idNum);

        if (isNaN(idNum)) {
            console.log('>>Error: ID no es un número válido');
            return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
        }

        const resultado = await sql`
            SELECT * FROM propiedades WHERE id = ${idNum}
        `;

        // sql devuelve un array. Si está vacío, la propiedad no existe
        if (resultado.length === 0) {
            console.log('>>Error: ID no es un número válido');
            return NextResponse.json({ error: 'Propiedad no encontrada' }, { status: 404 });
        }

        return NextResponse.json(resultado[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Error al consultar la propiedad' }, { status: 500 });
    }
}

// Actualizar una propiedad por ID
export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params; // <-- Desestructurar con await
        const idNum = parseInt(id, 10);

        if (isNaN(idNum)) {
            return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
        }

        const body = await request.json();

        const resultado = await sql`
      UPDATE propiedades
      SET 
        titulo = ${body.titulo},
        descripcion = ${body.descripcion || null},
        precio = ${body.precio},
        moneda = ${body.moneda || 'USD'},
        tipo = ${body.tipo},
        operacion = ${body.operacion},
        direccion = ${body.direccion || null},
        ciudad = ${body.ciudad || null},
        barrio = ${body.barrio || null},
        dormitorios = ${body.dormitorios || null},
        banos = ${body.banos || null},
        superficie_total = ${body.superficie_total || null},
        superficie_cubierta = ${body.superficie_cubierta || null},
        disponibilidad = ${body.disponibilidad || 'disponible'},
        imagenes = ${body.imagenes || null},
        actualizado_en = NOW()
      WHERE id = ${idNum}
      RETURNING *
    `;

        if (resultado.length === 0) {
            return NextResponse.json({ error: 'Propiedad no encontrada para actualizar' }, { status: 404 });
        }

        return NextResponse.json(resultado[0]);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Error al actualizar la propiedad' }, { status: 500 });
    }
}

// Eliminar una propiedad por ID
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = await params;
        const idNum = parseInt(id, 10);

        if (isNaN(idNum)) {
            return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
        }

        const resultado = await sql`
      DELETE FROM propiedades WHERE id = ${idNum} RETURNING id
    `;

        if (resultado.length === 0) {
            return NextResponse.json({ error: 'Propiedad no encontrada para eliminar' }, { status: 404 });
        }

        // Devolvemos un 200 OK con un mensaje de confirmación simple
        return NextResponse.json({ mensaje: 'Propiedad eliminada correctamente' });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Error al eliminar la propiedad' }, { status: 500 });
    }
}