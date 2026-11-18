// Cloudflare Pages Function: POST /api/subscribe
// Bekleme listesi kaydını Brevo'ya iletir. API anahtarı yalnızca burada,
// sunucu tarafında kullanılır; tarayıcıya hiç gitmez.

interface Env {
  BREVO_API_KEY?: string;
  BREVO_LIST_ID?: string;
  BREVO_DOI_TEMPLATE_ID?: string;
  BREVO_DOI_REDIRECT_URL?: string;
}

interface Context {
  request: Request;
  env: Env;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  // Yalnızca kendi sitemizden gelen istekleri kabul et.
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json(403, { ok: false, error: 'forbidden' });
  }

  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: 'bad_request' });
  }

  // Bot tuzağı doluysa kaydetmeden "tamam" de; bota ipucu verme.
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    return json(200, { ok: true });
  }

  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  if (!EMAIL.test(email) || email.length > 254) {
    return json(400, { ok: false, error: 'invalid_email' });
  }
  if (data.consent !== true) {
    return json(400, { ok: false, error: 'consent_required' });
  }
  const lang = data.lang === 'en' ? 'en' : 'tr';

  const listId = Number(env.BREVO_LIST_ID);
  if (!env.BREVO_API_KEY || !Number.isInteger(listId)) {
    return json(503, { ok: false, error: 'not_configured' });
  }

  const attributes = { LANGUAGE: lang, CONSENT_AT: new Date().toISOString() };
  const templateId = Number(env.BREVO_DOI_TEMPLATE_ID);
  const doubleOptIn = Number.isInteger(templateId) && templateId > 0 && !!env.BREVO_DOI_REDIRECT_URL;

  const endpoint = doubleOptIn
    ? 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation'
    : 'https://api.brevo.com/v3/contacts';
  const payload = doubleOptIn
    ? { email, attributes, includeListIds: [listId], templateId, redirectionUrl: env.BREVO_DOI_REDIRECT_URL }
    : { email, attributes, listIds: [listId], updateEnabled: true };

  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return json(502, { ok: false, error: 'upstream' });
  }

  if (!res.ok) {
    console.error('Brevo error', res.status, await res.text().catch(() => ''));
    return json(502, { ok: false, error: 'upstream' });
  }
  return json(200, { ok: true });
}

export const onRequest = () => json(405, { ok: false, error: 'method_not_allowed' });
