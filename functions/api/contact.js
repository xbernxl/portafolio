/* Cloudflare Pages Function: POST /api/contact
   Envía los mensajes del formulario a tu bot de Telegram sin exponer el token.
   Variables secretas requeridas en Cloudflare Pages:
   - TELEGRAM_BOT_TOKEN
   - TELEGRAM_CHAT_ID
*/

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'Solicitud inválida.' }, 400);
  }

  // Campo oculto anti-spam (honeypot): si viene lleno, simulamos éxito sin enviar nada
  if (typeof payload.website === 'string' && payload.website.trim() !== '') {
    return jsonResponse({ ok: true });
  }

  const name = String(payload.name || '').trim().slice(0, 100);
  const contact = String(payload.contact || '').trim().slice(0, 150);
  const message = String(payload.message || '').trim().slice(0, 2000);

  if (!name || !contact || !message) {
    return jsonResponse(
      { error: 'Completa tu nombre, tu medio de contacto y el mensaje.' },
      400
    );
  }

  const token = String(env.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = String(env.TELEGRAM_CHAT_ID || '').trim();

  if (!token || !chatId) {
    return jsonResponse(
      { error: 'El formulario aún no está configurado en el servidor.' },
      500
    );
  }

  const text = [
    'Nuevo mensaje desde tu portafolio',
    '',
    `Nombre: ${name}`,
    `Contacto: ${contact}`,
    `Mensaje:\n${message}`
  ].join('\n');

  try {
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true
        })
      }
    );

    if (!telegramRes.ok) {
      const tgErr = await telegramRes.json().catch(() => ({}));
      return jsonResponse(
        {
          error: 'No se pudo entregar el mensaje en este momento.',
          detail: tgErr.description || `HTTP ${telegramRes.status}`
        },
        502
      );
    }

    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse(
      { error: 'Error de conexión al enviar el mensaje.' },
      502
    );
  }
}
