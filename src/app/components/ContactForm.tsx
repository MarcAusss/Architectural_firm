'use client';

import { useState } from 'react';

type FormState = { status: 'idle' | 'sending' | 'success' | 'error'; message: string };
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

export default function ContactForm() {
  const [state, setState] = useState<FormState>({ status: 'idle', message: '' });
  const [errors, setErrors] = useState<Errors>({});

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const nextErrors: Errors = {};
    if (String(values.name || '').trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email || ''))) nextErrors.email = 'Enter a valid email address.';
    if (String(values.message || '').trim().length < 10) nextErrors.message = 'Tell us a little more about your project.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { setState({ status: 'error', message: 'Review the highlighted fields.' }); return; }

    setState({ status: 'sending', message: 'Sending your enquiry…' });
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      const result = await response.json();
      if (response.ok) { form.reset(); setErrors({}); setState({ status: 'success', message: `${result.message} We usually respond within two business days.` }); }
      else setState({ status: 'error', message: result.message || 'Please email us directly.' });
    } catch { setState({ status: 'error', message: 'The form is temporarily unavailable. Please email us directly.' }); }
  }

  return (
    <form id='contact-form' onSubmit={submit} noValidate>
      <label className='honeypot' aria-hidden='true'>Website<input name='website' tabIndex={-1} autoComplete='off' /></label>
      <label>Name *<input name='name' required autoComplete='name' aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} onChange={() => setErrors((value) => ({ ...value, name: undefined }))} />{errors.name && <span className='field-error' id='name-error'>{errors.name}</span>}</label>
      <label>Email *<input name='email' type='email' required autoComplete='email' aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} onChange={() => setErrors((value) => ({ ...value, email: undefined }))} />{errors.email && <span className='field-error' id='email-error'>{errors.email}</span>}</label>
      <label>Project type<select name='projectType' defaultValue=''><option value='' disabled>Select one</option><option>Architecture</option><option>Interior Design</option><option>Master Planning</option><option>Visualization</option></select></label>
      <label>Location<input name='location' autoComplete='address-level2' /></label>
      <label>Budget range<select name='budget' defaultValue=''><option value=''>Prefer not to say</option><option>Under ₱2M</option><option>₱2M–₱5M</option><option>₱5M–₱10M</option><option>₱10M+</option></select></label>
      <label>Target timeline<input name='timeline' placeholder='e.g. Q3 2027' /></label>
      <label>Project brief *<textarea name='message' rows={5} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} onChange={() => setErrors((value) => ({ ...value, message: undefined }))} />{errors.message && <span className='field-error' id='message-error'>{errors.message}</span>}</label>
      <button type='submit' disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Start a project ↗'}</button>
      <p className={`form-status ${state.status}`} role={state.status === 'error' ? 'alert' : 'status'} aria-live='polite'>{state.message}</p>
    </form>
  );
}
