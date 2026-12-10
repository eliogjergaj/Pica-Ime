'use client';

import { createContext, useCallback, useContext, useId, useState, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/cn';

/* ───────────── Toasts ───────────── */

type Toast = { id: number; kind: 'success' | 'error'; text: string };
const ToastContext = createContext<(kind: Toast['kind'], text: string) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((kind: Toast['kind'], text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, kind, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), kind === 'error' ? 7000 : 3500);
  }, []);
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-[min(92vw,380px)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.kind === 'error' ? 'alert' : 'status'}
            className={cn(
              'pointer-events-auto flex animate-pop items-start gap-3 rounded-2xl px-4 py-3 text-sm shadow-lift',
              t.kind === 'success' ? 'bg-ink text-white' : 'bg-tomato-700 text-white',
            )}
          >
            {t.kind === 'success' ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-olive-50" aria-hidden /> : <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />}
            <p className="flex-1">{t.text}</p>
            <button type="button" onClick={() => setToasts((all) => all.filter((x) => x.id !== t.id))} aria-label="Mbyll" className="opacity-70 hover:opacity-100">
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

/* ───────────── Layout pieces ───────────── */

export function AdminPageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-medium tracking-tight">{title}</h1>
        {description ? <p className="mt-1.5 max-w-2xl text-sm text-ink-soft">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function Card({ title, description, children, className }: { title?: string; description?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-2xl bg-white p-5 shadow-card ring-1 ring-ink/5 sm:p-7', className)}>
      {title ? (
        <header className="mb-5">
          <h2 className="font-sans text-base font-semibold text-ink">{title}</h2>
          {description ? <p className="mt-1 text-sm text-ink-muted">{description}</p> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export const adminButton = {
  primary: 'inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-tomato-600 px-4 text-sm font-semibold text-white transition hover:bg-tomato-700 disabled:opacity-50',
  secondary: 'inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-ink/15 bg-white px-4 text-sm font-semibold text-ink transition hover:border-ink/35 disabled:opacity-50',
  danger: 'inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-tomato-600/30 bg-white px-4 text-sm font-semibold text-tomato-700 transition hover:bg-tomato-50 disabled:opacity-50',
  ghost: 'inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-ink-soft transition hover:bg-ink/5 hover:text-ink disabled:opacity-40',
};

/* ───────────── Fields ───────────── */

export const inputClass =
  'block w-full rounded-xl border border-beige-300 bg-white px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-muted/60 transition focus:border-tomato-600 focus:ring-4 focus:ring-tomato-600/10 focus:outline-none disabled:bg-cream';

export function Field({ label, hint, children, className, htmlFor }: { label: string; hint?: string; children: ReactNode; className?: string; htmlFor?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1.5 text-xs text-ink-muted">{hint}</p> : null}
    </div>
  );
}

export function TextInput({ label, hint, className, ...props }: { label: string; hint?: string; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Field label={label} hint={hint} className={className} htmlFor={id}>
      <input id={id} {...props} className={inputClass} />
    </Field>
  );
}

export function TextArea({ label, hint, className, ...props }: { label: string; hint?: string; className?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Field label={label} hint={hint} className={className} htmlFor={id}>
      <textarea id={id} {...props} className={cn(inputClass, 'resize-y')} />
    </Field>
  );
}

function LangTag({ lang }: { lang: 'sq' | 'en' }) {
  return (
    <span className={cn('rounded-md px-1.5 py-0.5 text-[0.65rem] font-bold tracking-wider', lang === 'sq' ? 'bg-tomato-50 text-tomato-700' : 'bg-olive-50 text-olive-700')}>
      {lang === 'sq' ? 'SHQIP' : 'ENGLISH'}
    </span>
  );
}

/** Two inputs side by side: Albanian (required) and English. */
export function Bilingual({
  label,
  hint,
  sq,
  en,
  onSq,
  onEn,
  multiline = false,
  rows = 3,
  maxLength,
  placeholderSq,
  placeholderEn,
}: {
  label: string;
  hint?: string;
  sq: string;
  en: string;
  onSq: (v: string) => void;
  onEn: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  placeholderSq?: string;
  placeholderEn?: string;
}) {
  const id = useId();
  const render = (lang: 'sq' | 'en') => {
    const common = {
      id: `${id}-${lang}`,
      value: lang === 'sq' ? sq : en,
      maxLength,
      placeholder: lang === 'sq' ? placeholderSq : placeholderEn,
      className: cn(inputClass, multiline && 'resize-y'),
      onChange: (e: { target: { value: string } }) => (lang === 'sq' ? onSq : onEn)(e.target.value),
    };
    return (
      <div>
        <label htmlFor={`${id}-${lang}`} className="mb-1.5 flex items-center gap-2 text-xs text-ink-muted">
          <LangTag lang={lang} />
          <span className="sr-only">{label}</span>
        </label>
        {multiline ? <textarea rows={rows} {...common} /> : <input {...common} />}
      </div>
    );
  };
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-ink">{label}</legend>
      <div className="grid gap-3 md:grid-cols-2">
        {render('sq')}
        {render('en')}
      </div>
      {hint ? <p className="mt-1.5 text-xs text-ink-muted">{hint}</p> : null}
    </fieldset>
  );
}

export function Toggle({ checked, onChange, label, description, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; disabled?: boolean }) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-beige-200 bg-cream/50 px-4 py-3">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description ? <span className="mt-0.5 block text-xs text-ink-muted">{description}</span> : null}
      </label>
      <Switch id={id} checked={checked} onChange={onChange} disabled={disabled} label={label} />
    </div>
  );
}

export function Switch({ checked, onChange, disabled, label, id }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; label: string; id?: string }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition disabled:opacity-50',
        checked ? 'bg-olive-600' : 'bg-beige-300',
      )}
    >
      <span className={cn('inline-block size-5 rounded-full bg-white shadow transition', checked ? 'translate-x-5.5' : 'translate-x-0.5')} />
    </button>
  );
}

/** Text area where every line is one list item (ingredients, offer contents…). Split on new lines only. */
export function linesToList(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}
