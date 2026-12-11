import { cn } from '@/lib/utils'

/** Youluno Express logo mark */
export function LogoMark({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#141419" stroke="#2A2A35" strokeWidth="1.5" />
      <path d="M12 13H18.5L24.5 23.5L21 29.5L12 13Z" fill="#FFFFFF" />
      <path d="M36 13H29.5L21 28V36H27V28.5L36 13Z" fill="#EF4444" />
    </svg>
  )
}

/** Full wordmark lockup */
export function Logo({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <span className={cn('inline-flex items-center gap-2 select-none', className)}>
      <LogoMark size={size} />
      <span
        className="font-extrabold tracking-tight leading-none"
        style={{ fontSize: size * 0.56 }}
      >
        <span className="text-[#EF4444]">you</span>
        <span className="text-white">luno</span>
        <span className="ml-1.5 font-semibold text-white/70">express</span>
      </span>
    </span>
  )
}
