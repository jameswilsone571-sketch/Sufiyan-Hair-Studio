type Props = {
  variant?: 'light' | 'dark'
  size?: 'md' | 'lg'
  stacked?: boolean
}

/** SUFIYAN mark — an italic serif "S" cradled by an open champagne ring
 *  with a flowing hair strand sweeping beneath it. */
export function LogoMark({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Sufiyan Hair Studio logo mark">
      <path d="M47.6 11.2A27 27 0 1 0 56.8 30" fill="none" stroke="#C5A46D" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M51 15.5c.8 3.2.6 6.6-.6 9.7" fill="none" stroke="#A69B8B" strokeWidth="1.4" strokeLinecap="round" />
      <text x="31" y="44" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight={600} fontSize="39" fill="#C5A46D">S</text>
      <path d="M13 44c8 7.5 21 10.5 33 7 3.6-1 6.6-2.8 8.8-5.2" fill="none" stroke="#A69B8B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="50.5" cy="14.5" r="1.9" fill="#C5A46D" />
    </svg>
  )
}

export default function Logo({ variant = 'light', size = 'md', stacked = false }: Props) {
  const main = variant === 'light' ? 'text-ivory' : 'text-ink'
  const sub = variant === 'light' ? 'text-gold' : 'text-golddark'
  const titleSize = size === 'lg' ? 'text-[26px]' : 'text-[19px]'
  return (
    <span className={`inline-flex ${stacked ? 'flex-col items-center text-center gap-3' : 'items-center gap-3'}`}>
      <LogoMark className={size === 'lg' ? 'h-16 w-16' : 'h-11 w-11'} />
      <span className="leading-none">
        <span className={`block font-sans font-bold tracking-[0.34em] ${titleSize} ${main}`}>SUFIYAN</span>
        <span className={`mt-1.5 flex items-center gap-2 text-[9px] font-bold tracking-[0.42em] ${sub} ${stacked ? 'justify-center' : ''}`}>
          <span className="h-px w-5 bg-gold/70" aria-hidden />
          HAIR STUDIO
          <span className="h-px w-5 bg-gold/70" aria-hidden />
        </span>
      </span>
    </span>
  )
}
