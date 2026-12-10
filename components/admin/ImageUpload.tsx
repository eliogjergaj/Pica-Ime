'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { ImagePlus, Loader2, RefreshCw } from 'lucide-react';
import { adminButton } from './ui';

const BUCKET = 'menu-images';
const MAX_INPUT_MB = 20;
const MAX_SIDE = 1600;

/** Resizes in the browser (max 1600 px, WebP/JPEG) so phone photos upload fast and load fast. */
async function prepareImage(file: File): Promise<{ blob: Blob; ext: string; type: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const toBlob = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));
  const webp = await toBlob('image/webp');
  if (webp && webp.type === 'image/webp') return { blob: webp, ext: 'webp', type: 'image/webp' };
  const jpeg = await toBlob('image/jpeg');
  if (!jpeg) throw new Error('encode');
  return { blob: jpeg, ext: 'jpg', type: 'image/jpeg' };
}

interface Props {
  value: string;
  onChange: (url: string) => void;
  folder: 'products' | 'offers';
  supabase: { url: string; key: string } | null;
  onError: (message: string) => void;
}

export function ImageUpload({ value, onChange, folder, supabase, onError }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const upload = async (file: File) => {
    if (!supabase) return onError('Ngarkimi i fotove kërkon lidhjen me Supabase.');
    if (!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)) return onError('Zgjidhni një foto JPG, PNG ose WebP.');
    if (file.size > MAX_INPUT_MB * 1024 * 1024) return onError(`Fotoja është shumë e madhe (maksimumi ${MAX_INPUT_MB} MB).`);
    setBusy(true);
    try {
      const { blob, ext, type } = await prepareImage(file);
      const client = createBrowserClient(supabase.url, supabase.key);
      const path = `${folder}/${crypto.randomUUID()}.${ext}`;
      const { error } = await client.storage.from(BUCKET).upload(path, blob, { contentType: type, cacheControl: '31536000', upsert: false });
      if (error) throw error;
      onChange(client.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
    } catch (e) {
      console.error(e);
      onError('Fotoja nuk u ngarkua. Kontrolloni lidhjen me internetin dhe provoni përsëri.');
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  };

  return (
    <div>
      <div
        className="relative flex aspect-[4/3] w-full max-w-md items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-beige-300 bg-cream"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files[0];
          if (f) void upload(f);
        }}
      >
        {value ? (
          <Image src={value} alt="" fill sizes="448px" className="object-cover" />
        ) : (
          <div className="px-6 text-center text-sm text-ink-muted">
            <ImagePlus className="mx-auto mb-2 size-8 text-beige-500" aria-hidden />
            Tërhiqni një foto këtu ose klikoni “Ngarko foto”.
          </div>
        )}
        {busy ? (
          <div className="absolute inset-0 grid place-items-center bg-white/70">
            <Loader2 className="size-8 animate-spin text-tomato-600" aria-label="Duke ngarkuar…" />
          </div>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className={adminButton.secondary} onClick={() => input.current?.click()} disabled={busy}>
          {value ? <RefreshCw className="size-4" aria-hidden /> : <ImagePlus className="size-4" aria-hidden />}
          {value ? 'Ndrysho foton' : 'Ngarko foto'}
        </button>
        <p className="text-xs text-ink-muted">JPG, PNG ose WebP. Përshtatet automatikisht. Rekomandohet foto horizontale.</p>
      </div>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void upload(f);
        }}
      />
    </div>
  );
}
