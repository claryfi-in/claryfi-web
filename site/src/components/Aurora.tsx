import { cx } from '../lib/cx'

// Slow warm light fields behind the hero and the closing call to action. Pure
// CSS, in the brand's teal and brass rather than the template's ember.
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div
      aria-hidden
      className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={{ opacity: intensity }}
    >
      <div className="round absolute left-1/2 top-[-26%] h-[70%] w-[92%] -translate-x-1/2 animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(22_134_140/0.20),transparent)] blur-3xl" />
      <div className="round absolute left-[2%] top-[4%] h-[58%] w-[52%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(185_132_34/0.16),transparent)] blur-3xl" />
      <div className="round absolute right-[0%] top-[12%] h-[54%] w-[48%] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(23_50_77/0.13),transparent)] blur-3xl" />
    </div>
  )
}
