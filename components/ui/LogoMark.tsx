/** PICA IME brand mark: a pizza with one slice pulled away. Original artwork. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M24 25 L40.45 15.5 A19 19 0 1 1 24 6 Z" fill="#B3261E" />
      <path d="M25.75 21.97 L25.75 2.97 A19 19 0 0 1 42.2 12.47 Z" fill="#B3261E" />
      <g fill="#FAF6EF">
        <circle cx="16.5" cy="21.5" r="2.3" />
        <circle cx="28.5" cy="33" r="2.3" />
        <circle cx="16" cy="33.5" r="1.7" />
        <circle cx="33" cy="25.5" r="1.7" />
        <circle cx="31.4" cy="11.6" r="1.6" />
      </g>
      <path d="M21 31.5c1.4-2.6 4.1-3.6 6.4-3.2-.9 2.4-3.6 4-6.4 3.2z" fill="#6B7A3A" />
    </svg>
  );
}
