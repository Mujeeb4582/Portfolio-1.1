import { cn } from '@/app/lib/utils'

type LinkButtonProps = React.ComponentProps<'a'> & {
  /** `primary` is the one filled hire action; `ghost` is every secondary action. */
  variant?: 'primary' | 'ghost'
}

/** A link styled as a pill button, at least 48px tall for touch. */
export function LinkButton({ variant = 'primary', className, ...props }: LinkButtonProps) {
  return (
    <a
      className={cn(
        'inline-flex min-h-12 items-center rounded-full px-6 text-[15px] font-semibold transition-[translate,background-color] duration-150 ease-out active:translate-y-px',
        variant === 'primary'
          ? 'bg-brand1 text-on-accent hover:-translate-y-px hover:bg-brand2'
          : 'border border-line text-ink hover:bg-ground-2',
        className
      )}
      {...props}
    />
  )
}
