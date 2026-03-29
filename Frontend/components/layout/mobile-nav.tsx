'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, User, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Logo } from './logo'
import { NAV_LINKS } from '@/lib/utils/constants'
import { categories } from '@/lib/data/products'
import { useAuth } from '@/lib/hooks/use-auth'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname()
  const { user, isAuthenticated } = useAuth()

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer - H3: User control and freedom */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-full max-w-xs transform border-r border-border bg-background shadow-xl transition-transform duration-300 ease-in-out lg:hidden',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegacion"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Logo size="sm" variant="dark" />
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Cerrar menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          {/* User info if logged in - H6: Recognition rather than recall */}
          {isAuthenticated && user && (
            <div className="border-b border-border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                  {user.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{user.name || 'Usuario'}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation - H4: Consistency and standards */}
          <nav className="flex-1 overflow-y-auto p-4" aria-label="Menu principal">
            <ul className="space-y-1" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors',
                      pathname === link.href
                        ? 'bg-accent/10 text-accent'
                        : 'text-foreground hover:bg-muted'
                    )}
                    aria-current={pathname === link.href ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Categories */}
            <div className="mt-6 border-t border-border pt-6">
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Categorias
              </p>
              <ul className="mt-3 space-y-1" role="list">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/productos?category=${category.slug}`}
                      onClick={onClose}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Footer actions - clear CTAs */}
          <div className="border-t border-border p-4">
            {isAuthenticated ? (
              <div className="flex flex-col gap-2">
                <Button asChild variant="outline" className="w-full justify-start gap-2">
                  <Link href="/cuenta" onClick={onClose}>
                    <User className="h-4 w-4" aria-hidden="true" />
                    Mi Cuenta
                  </Link>
                </Button>
                <Button asChild className="w-full justify-start gap-2">
                  <Link href="/carrito" onClick={onClose}>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Ver Carrito
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Button asChild variant="outline" className="w-full">
                  <Link href="/login" onClick={onClose}>
                    Iniciar Sesion
                  </Link>
                </Button>
                <Button asChild className="w-full">
                  <Link href="/registro" onClick={onClose}>
                    Crear Cuenta
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
