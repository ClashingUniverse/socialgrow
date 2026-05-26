import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  hint,
  className,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-white/50 mb-1.5">{label}</label>
      )}
      <input
        ref={ref}
        className={cn(
          'w-full bg-white/[0.04] border rounded-xl px-4 py-2.5 text-sm text-white',
          'placeholder-white/25 outline-none transition-colors',
          error
            ? 'border-red-500/40 focus:border-red-500/60'
            : 'border-white/[0.08] hover:border-white/[0.15] focus:border-brand-600/60',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
      {hint && !error && <p className="text-xs text-white/25 mt-1">{hint}</p>}
    </div>
  )
})

Input.displayName = 'Input'
