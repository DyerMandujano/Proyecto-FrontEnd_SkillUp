// Routing Middleware de Vercel: entrega index.html con una CSP que usa un nonce distinto en cada carga.
// Así los estilos que Angular inserta funcionan sin permitir 'unsafe-inline'.

// Solo rutas de la aplicación. Los archivos con extensión (js, css, imágenes, index.html)
// se sirven directamente y reciben sus cabeceras desde vercel.json.
export const config = {
  matcher: ['/((?!.*\\.[A-Za-z0-9]+$).*)'],
};

const API = 'https://pry-backend-skillup.onrender.com';

function politica(nonce: string): string {
  return [
    "default-src 'self'",
    "script-src 'self' https://www.youtube.com",
    `style-src 'self' 'nonce-${nonce}' https://fonts.googleapis.com`,
    "font-src 'self' https://fonts.gstatic.com data: blob:",
    `img-src 'self' data: blob: ${API} https://images.unsplash.com https://i.ytimg.com`,
    `media-src 'self' blob: ${API}`,
    `connect-src 'self' ${API}`,
    `frame-src https://www.youtube.com https://youtube.com blob: ${API}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

export default async function middleware(request: Request): Promise<Response> {
  // /index.html no coincide con el matcher, así que esta petición no vuelve a pasar por aquí.
  // Se reenvía la cookie para que funcione en vistas previas protegidas.
  const cookie = request.headers.get('cookie');
  const plantilla = await fetch(new URL('/index.html', request.url), {
    headers: cookie ? { cookie } : {},
  });
  if (!plantilla.ok) {
    return new Response('No se pudo cargar la aplicación.', { status: 502 });
  }

  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const html = (await plantilla.text()).replaceAll('__CSP_NONCE__', nonce);

  return new Response(request.method === 'HEAD' ? null : html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // Sin caché: cada respuesta debe llevar un nonce nuevo.
      'Cache-Control': 'private, no-store',
      'Content-Security-Policy': politica(nonce),
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Access-Control-Allow-Origin': 'https://proyecto-front-end-skill-up-two.vercel.app',
    },
  });
}
