'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/config/restaurant';
import { useSettings } from '@/components/providers/SettingsProvider';
import { cleanText, isValidPhone, LIMITS } from '@/lib/validation';
import type { Dictionary } from '@/i18n/dictionaries/sq';

type Labels = Dictionary['contactPage']['form'] & { errors: Dictionary['checkout']['errors'] };
type Field = 'name' | 'phone' | 'message';

export function ContactForm({ labels }: { labels: Labels }) {
  const [values, setValues] = useState({ name: '', phone: '', subject: 'general', message: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const { whatsappNumber } = useSettings();

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (cleanText(values.name, LIMITS.name).replace(/[^\p{L}]/gu, '').length < 3) e.name = labels.errors.fullName;
    if (!isValidPhone(values.phone)) e.phone = labels.errors.phone;
    if (cleanText(values.message, LIMITS.message).length < 10) e.message = labels.errors.message;
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`contact-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    const subject = labels.subjects[values.subject as keyof Labels['subjects']] ?? labels.subjects.general;
    const text = [
      labels.waIntro,
      '',
      `*${labels.subject}:* ${subject}`,
      `*${labels.name}:* ${cleanText(values.name, LIMITS.name)}`,
      `*${labels.phone}:* ${cleanText(values.phone, LIMITS.phone)}`,
      '',
      cleanText(values.message, LIMITS.message),
    ].join('\n');
    window.open(whatsappLink(whatsappNumber, text), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (k in errors) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const errorText = (f: Field) =>
    errors[f] ? (
      <p id={`contact-${f}-error`} className="mt-1.5 text-sm text-tomato-700">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">{labels.name}</label>
          <input id="contact-name" name="name" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={set('name')} className="field" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold">{labels.phone}</label>
          <input id="contact-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} value={values.phone} onChange={set('phone')} className="field" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'contact-phone-error' : undefined} />
          {errorText('phone')}
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold">{labels.subject}</label>
        <select id="contact-subject" name="subject" value={values.subject} onChange={set('subject')} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%236b6259%22><path d=%22M5.5 7.5l4.5 4.5 4.5-4.5%22 stroke=%22%236b6259%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat pr-10">
          {Object.entries(labels.subjects).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">{labels.message}</label>
        <textarea id="contact-message" name="message" rows={5} maxLength={LIMITS.message} value={values.message} onChange={set('message')} className="field resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
        {errorText('message')}
      </div>
      <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-tomato-600 px-6 font-semibold text-white transition hover:bg-tomato-700 sm:w-auto">
        <MessageCircle className="size-4" aria-hidden />
        {labels.submit}
      </button>
      <div aria-live="polite">
        {sent ? (
          <p className="flex gap-2 rounded-xl bg-olive-50 px-4 py-3 text-sm text-olive-700">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
            {labels.success}
          </p>
        ) : null}
      </div>
    </form>
  );
}
