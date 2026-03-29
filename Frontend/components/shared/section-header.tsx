import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-8 lg:mb-12',
        align === 'center' && 'text-center',
        className
      )}
    >
      {/* Decorative line - inspired by logo */}
      <div
        className={cn(
          'mb-4 flex items-center gap-3',
          align === 'center' && 'justify-center'
        )}
      >
        <div className="h-px w-8 bg-primary" />
        <div className="h-1 w-1 bg-primary" />
        <div className="h-px w-8 bg-primary" />
      </div>
      
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      
      {subtitle && (
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
