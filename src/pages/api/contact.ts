import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  if (request.method === 'POST') {
    const data = await request.json();
    
    // Aquí procesa el formulario de contacto
    console.log('Mensaje recibido:', data);
    
    return new Response(
      JSON.stringify({ success: true, message: 'Mensaje enviado' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
  
  return new Response(
    JSON.stringify({ error: 'Método no permitido' }),
    { status: 405, headers: { 'Content-Type': 'application/json' } }
  );
};
