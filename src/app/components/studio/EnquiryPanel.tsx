'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { open: boolean; onClose: () => void };
const steps = ['Personal information', 'Architectural experience', 'Project type', 'Location + timeline', 'Estimated budget', 'Builder information', 'Project brief', 'Referral information'];

export default function EnquiryPanel({ open, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const keydown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', keydown); };
  }, [open, onClose]);

  const next = () => {
    const section = formRef.current?.querySelector<HTMLElement>(`[data-step='${step}']`);
    const fields = Array.from(section?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input,textarea,select') ?? []);
    if (!fields.every((field) => field.reportValidity())) return;
    setStep((value) => Math.min(7, value + 1));
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('Sending your enquiry…');
    try {
      const data = Object.fromEntries(new FormData(event.currentTarget));
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json();
      setStatus(result.message || (response.ok ? 'Thank you. We will be in touch.' : 'Please email the studio directly.'));
      if (response.ok) event.currentTarget.reset();
    } catch { setStatus('We could not send your enquiry. Please email hello@grandarch.studio directly.'); }
  }

  return (
    <div className={`enquiry-shell ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button className='enquiry-scrim' type='button' onClick={onClose} tabIndex={open ? 0 : -1} aria-label='Close enquiry' />
      <aside className='enquiry-panel' role='dialog' aria-modal='true' aria-labelledby='enquiry-title'>
        <div className='enquiry-head'><span>(Project enquiry)</span><button ref={closeRef} type='button' onClick={onClose}>Close</button></div>
        <div className='enquiry-intro'><h2 id='enquiry-title'>Tell us about<br />your project.</h2><p>Share the early details below. The studio will review your enquiry and respond directly.</p></div>
        <form ref={formRef} onSubmit={submit}>
          <label className='honeypot' aria-hidden='true'>Website<input name='website' tabIndex={-1} autoComplete='off' /></label>
          <div className='enquiry-progress'><span>{String(step + 1).padStart(2, '0')} / 08</span><i style={{ width: `${(step + 1) * 12.5}%` }} /></div>
          <h3>{steps[step]}</h3>
          <fieldset data-step='0' hidden={step !== 0}><label>Name *<input name='name' required autoComplete='name' /></label><label>Email *<input name='email' required type='email' autoComplete='email' /></label><label>Phone<input name='phone' autoComplete='tel' /></label></fieldset>
          <fieldset data-step='1' hidden={step !== 1}><legend>Have you worked with an architect before?</legend><label className='choice'><input type='radio' name='experience' value='Yes' required /> Yes</label><label className='choice'><input type='radio' name='experience' value='No' /> No</label></fieldset>
          <fieldset data-step='2' hidden={step !== 2}><label>What type of project?<select name='projectType' required defaultValue=''><option value='' disabled>Select one</option><option>New home</option><option>Renovation + extension</option><option>Commercial</option><option>Interior design</option><option>Other / unsure</option></select></label></fieldset>
          <fieldset data-step='3' hidden={step !== 3}><label>Project location *<input name='location' required placeholder='City / Province, Philippines' /></label><label>Target timeline<input name='timeline' placeholder='e.g. Q3 2027' /></label></fieldset>
          <fieldset data-step='4' hidden={step !== 4}><label>Estimated project budget<select name='budget' defaultValue=''><option value=''>Prefer not to say</option><option>Under ₱2M</option><option>₱2M–₱5M</option><option>₱5M–₱10M</option><option>₱10M–₱25M</option><option>₱25M+</option></select></label></fieldset>
          <fieldset data-step='5' hidden={step !== 5}><label>Have you engaged a builder?<select name='builderStatus' defaultValue='Not yet'><option>Yes</option><option>Not yet</option><option>We would like help selecting one</option></select></label><label>Builder details<input name='builder' /></label></fieldset>
          <fieldset data-step='6' hidden={step !== 6}><label>Project brief *<textarea name='message' rows={7} minLength={10} required placeholder='Tell us about the site, your needs, and what matters most.' /></label></fieldset>
          <fieldset data-step='7' hidden={step !== 7}><label>How did you hear about us?<select name='referral' defaultValue=''><option value=''>Select one</option><option>Referral</option><option>Google</option><option>Instagram</option><option>Other</option></select></label><label>Additional details<input name='referralDetails' /></label></fieldset>
          <div className='enquiry-nav'>{step > 0 && <button type='button' onClick={() => setStep((value) => value - 1)}>← Back</button>}<span />{step < 7 ? <button type='button' onClick={next}>Next →</button> : <button type='submit'>Submit enquiry →</button>}</div>
          <p className='enquiry-status' role='status'>{status}</p>
        </form>
      </aside>
    </div>
  );
}
