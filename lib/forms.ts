import { SITE } from './site';

/**
 * Sends a form to BOA Garden's inbox.
 *
 * With NEXT_PUBLIC_WEB3FORMS_KEY set (free key from https://web3forms.com, made with
 * boagardenstudio@gmail.com), messages go straight to the inbox. Without a key, the
 * visitor's email app opens with the message filled in.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

export type FormResult = { ok: true; via: 'web3forms' | 'mailto' } | { ok: false; error: string };

export const formsConnected = ACCESS_KEY.length > 0;

export async function submitForm(subject: string, fields: Record<string, string>): Promise<FormResult> {
  if (!formsConnected) {
    const body = Object.entries(fields)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { ok: true, via: 'mailto' };
  }
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: ACCESS_KEY, subject, from_name: 'BOA Garden website', ...fields }),
    });
    const data = await res.json();
    if (res.ok && data.success) return { ok: true, via: 'web3forms' };
    return { ok: false, error: data.message || 'Something went wrong. Please try again.' };
  } catch {
    return { ok: false, error: 'Could not send right now. Please try again or message us on WhatsApp.' };
  }
}
