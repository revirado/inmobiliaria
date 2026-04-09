import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    console.log('>>GET /api/propiedades - Consultando todas las propiedades');
    const propiedades = await sql`
      SELECT * FROM propiedades ORDER BY creado_en DESC
    `;
    return NextResponse.json(propiedades);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error al consultar propiedades' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const resultado = await sql`
      INSERT INTO propiedades (
      titulo, descripcion, precio, moneda, 
      tipo, operacion, direccion, ciudad, barrio, 
      dormitorios, banos, superficie_total, superficie_cubierta, imagenes
      )
      VALUES (
        ${body.titulo},
        ${body.descripcion || null},
        ${body.precio},
        ${body.moneda || 'USD'},
        ${body.tipo},
        ${body.operacion},
        ${body.direccion || null},
        ${body.ciudad || null},
        ${body.barrio || null},
        ${body.dormitorios || null},
        ${body.banos || null},
        ${body.superficie_total || null},
        ${body.superficie_cubierta || null},
        ${body.imagenes || null}
      )
      RETURNING *
    `;

    return NextResponse.json(resultado[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error al crear propiedad' }, { status: 500 });
  }
}