import { cn } from '@/lib/utils'

// ─── Badge ───────────────────────────────────────────────────

type BadgeVariant = 'default' | 'brand' | 'green' | 'red' | 'amber' | 'purple'

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-white/[0.07] text-white/60',
  brand:   'bg-brand-600/10 text-brand-400 border border-brand-600/20',
  green:   'bg-green-500/10 text-green-400 border border-green-500/20',
  red:     'bg-red-500/10 text-red-400 border border-red-500/20',
  amber:   'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  purple:  'bg-purple-500/10 text-purple-400 border border-purple-500/20',
}

export function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      badgeVariants[variant],
      className
    )}>
      {children}
    </span>
  )
}

// ─── Card ────────────────────────────────────────────────────

export function Card({
  children,
  className,
  brand,
}: {
  children: React.ReactNode
  className?: string
  brand?: boolean
}) {
  return (
    <div className={cn(
      'rounded-xl p-5',
      brand ? 'glass-brand' : 'glass',
      className
    )}>
      {children}
    </div>
  )
}
