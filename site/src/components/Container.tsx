import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  // 320px phones get 16px gutters so body copy keeps a usable measure.
  return <div className={cx('mx-auto w-full max-w-[1140px] px-4 min-[380px]:px-5 sm:px-8', className)}>{children}</div>
}
