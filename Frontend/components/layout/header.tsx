'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, User, Search, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Logo } from './logo'
import { MobileNav } from './mobile-nav'
import { useCart } from '@/lib/hooks/use-cart'
import { NAV_LINKS } from '@/lib/utils/constants'
import { useState } from 'react'
import { CartSheet } from '@/components/cart/cart-sheet'

export function Header() {
  const pathname = usePathname()
  const { totalItems } = useCart()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Abrir menu de navegacion"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>

          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="SUKA Tactical - Ir al inicio">
            <Logo size="sm" />
          </Link>

          {/* Desktop Navigation - H4: Consistency and standards */}
          <nav className="hidden lg:flex lg:items-center lg:gap-8" aria-label="Navegacion principal">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm font-medium transition-colors hover:text-foreground',
                  pathname === link.href
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                )}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
                {/* Active indicator - H1: Visibility of system status */}
                {pathname === link.href && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-accent" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions - Clear affordances */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="hidden sm:flex"
            >
              <Link href="/productos?search=true" aria-label="Buscar productos">
                <Search className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild>
              <Link href="/cuenta" aria-label="Mi cuenta">
                <User className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>

            {/* Cart button with clear count - H1: Visibility of system status */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setCartOpen(true)}
              aria-label={`Carrito de compras${totalItems > 0 ? `, ${totalItems} productos` : ', vacio'}`}
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {totalItems > 0 && (
                <span 
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground"
                  aria-hidden="true"
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </>
  )
}
