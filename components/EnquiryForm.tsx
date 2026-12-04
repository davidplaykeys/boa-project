'use client';

import { useState, type FormEvent } from 'react';
import { submitForm, formsConnected } from '@/lib/forms';

type Status = { kind: 'idle' | 'sending' | 'sent' | 'error'; text?: string };

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // spam trap
    const fields: Record<string, string> = {};
    for (const key of ['name', 'email', 'phone', 'topic', 'message']) fields[key] = String(data.get(key) ?? '');

    setStatus({ kind: 'sending' });
    const result = await submitForm(`BOA Garden enquiry: ${fields.topic}`, fields);
    if (!result.ok) return setStatus({ kind: 'error', text: result.error });
    if (result.via === 'web3forms') {
      form.reset();
      setStatus({ kind: 'sent', text: 'Thank you! Your enquiry has been sent. We’ll get back to you soon.' });
    } else {
      setStatus({ kind: 'sent', text: 'Your email app opens with the enquiry. Press Send there to deliver it.' });
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="field">
          <span>Your name</span>
          <input required maxLength={120} autoComplete="name" placeholder="Your name" name="name" />
        </label>
        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            name="email"
          />
        </label>
      </div>
      <label className="field">
        <span>
          Phone number <small>(optional)</small>
        </span>
        <input type="tel" maxLength={30} autoComplete="tel" placeholder="Your contact number" name="phone" />
      </label>
      <label className="field">
        <span>I’m interested in</span>
        <select name="topic">
          <option>General enquiry</option>
          <option>BOA Shine Club</option>
          <option>BOA Creator Studio</option>
          <option>Weekly workshops</option>
          <option>Workbooks &amp; activity boxes</option>
          <option>Guiding Stars</option>
        </select>
      </label>
      <label className="field">
        <span>Your message</span>
        <textarea
          name="message"
          required
          minLength={5}
          maxLength={5000}
          rows={3}
          placeholder="Tell us what you would like to explore…"
        />
      </label>
      <label className="honey" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" name="website" />
      </label>
      <label className="check-field">
        <input type="checkbox" required name="consent" />
        <span>BOA Garden may contact me about this enquiry.</span>
      </label>
      <button className="btn btn-navy full" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending…' : formsConnected ? 'Send enquiry' : 'Open email to send'}
      </button>
      <p className="form-footnote">Prefer chatting? Use the WhatsApp button to message us directly.</p>
      <p className="small" role="status">
        {status.text ??
          (formsConnected
            ? ''
            : 'This opens your email app with your enquiry filled in. Press Send there to deliver it.')}
      </p>
    </form>
  );
}
