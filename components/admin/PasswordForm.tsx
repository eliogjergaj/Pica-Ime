'use client';

import { useActionState, useEffect, useRef } from 'react';
import { Loader2, Save } from 'lucide-react';
import { changePassword } from '@/lib/admin/actions';
import { adminButton, inputClass } from './ui';

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) form.current?.reset();
  }, [state]);
  return (
    <form ref={form} action={action} className="space-y-4">
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">Fjalëkalimi i ri</label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="confirm" className="mb-1.5 block text-sm font-semibold">Përsëriteni</label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={10} required className={inputClass} />
      </div>
      {state ? (
        <p role={state.ok ? 'status' : 'alert'} className={state.ok ? 'rounded-xl bg-olive-50 px-4 py-3 text-sm text-olive-700' : 'rounded-xl bg-tomato-50 px-4 py-3 text-sm text-tomato-800'}>
          {state.ok ? state.message : state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className={adminButton.primary}>
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Save className="size-4" aria-hidden />}Ndrysho fjalëkalimin
      </button>
    </form>
  );
}
