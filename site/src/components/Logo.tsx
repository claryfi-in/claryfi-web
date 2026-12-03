import { cx } from '../lib/cx'

// The ClaryFi mark: a teal arc, a navy compass needle and a gold star, drawn
// as SVG so it stays crisp on every display.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cx('size-9 shrink-0', className)} fill="none">
      <path
        d="M27.8 7.4A15.5 15.5 0 1 0 33 23.6"
        stroke="#16868C"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path d="M19 9.6 25 28.4 19 24.2 13 28.4Z" fill="#17324D" />
      <path
        d="M30.6 4.2l1.1 2.5 2.5 1.1-2.5 1.1-1.1 2.5-1.1-2.5-2.5-1.1 2.5-1.1z"
        fill="#B98422"
      />
    </svg>
  )
}

export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <a
      href={href}
      className={cx('inline-flex items-center gap-2.5 text-fg', className)}
      aria-label="ClaryFi — career guidance, home"
    >
      <LogoMark />
      <span className="flex items-baseline font-display text-[21px] font-extrabold leading-none tracking-[-0.04em]">
        ClaryFi
        <span className="ml-0.5 text-[13px] font-bold text-teal">.in</span>
      </span>
    </a>
  )
}
