'use client';

import { useActionState } from 'react';
import { Loader2, LogIn } from 'lucide-react';
import { signIn } from '@/lib/admin/actions';
import { inputClass } from './ui';

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">Fjalëkalimi</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputClass} />
      </div>
      {state && !state.ok ? (
        <p role="alert" className="rounded-xl bg-tomato-50 px-4 py-3 text-sm font-medium text-tomato-800">{state.error}</p>
      ) : null}
      <button type="submit" disabled={pending} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-tomato-600 font-semibold text-white transition hover:bg-tomato-700 disabled:opacity-60">
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <LogIn className="size-4" aria-hidden />}
        Hyr në panel
      </button>
    </form>
  );
}
