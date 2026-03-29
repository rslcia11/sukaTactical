'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useCart } from '@/lib/hooks/use-cart'
import { formatPrice } from '@/lib/utils/format'
import { SHIPPING_THRESHOLD } from '@/lib/utils/constants'

export default function CarritoPage() {
  const {
    items,
    subtotal,
    shipping,
    tax,
    total,
    totalItems,
    updateQuantity,
    removeItem,
  } = useCart()

  const freeShippingProgress = Math.min((subtotal / SHIPPING_THRESHOLD) * 100, 100)
  const amountToFreeShipping = SHIPPING_THRESHOLD - subtotal

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
          <div className="rounded-full bg-muted p-8">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="mt-6 text-2xl font-semibold">Tu carrito esta vacio</h1>
          <p className="mt-2 text-muted-foreground">
            Explora nuestros productos y anade algo a tu carrito
          </p>
          <Button asChild className="mt-8 gap-2">
            <Link href="/productos">
              Ver Productos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold sm:text-3xl">
              Carrito ({totalItems})
            </h1>
            <Link
              href="/productos"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Continuar comprando
            </Link>
          </div>

          {/* Free shipping progress */}
          {amountToFreeShipping > 0 && (
            <div className="mt-6 border border-border bg-muted/30 p-4">
              <p className="text-sm">
                Te faltan <span className="font-medium text-accent">{formatPrice(amountToFreeShipping)}</span> para envio gratis
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-border border-y border-border">
                {items.map((item) => (
                  <li key={item.product.id} className="py-6">
                    <div className="flex gap-4 sm:gap-6">
                      {/* Image */}
                      <Link
                        href={`/productos/${item.product.slug}`}
                        className="relative h-24 w-24 flex-shrink-0 overflow-hidden bg-muted sm:h-32 sm:w-32"
                      >
                        <Image
                          src={item.product.images[0] || '/images/placeholder.jpg'}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </Link>

                      {/* Info */}
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between">
                          <div>
                            <p className="text-xs uppercase tracking-wider text-muted-foreground">
                              {item.product.category.name}
                            </p>
                            <h3 className="mt-1 font-medium">
                              <Link
                                href={`/productos/${item.product.slug}`}
                                className="hover:text-foreground transition-colors"
                              >
                                {item.product.name}
                              </Link>
                            </h3>
                            {item.selectedVariants?.map((v) => (
                              <p key={v.id} className="mt-1 text-sm text-muted-foreground">
                                {v.type === 'color' ? 'Color' : 'Talla'}: {v.name}
                              </p>
                            ))}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 -mr-2"
                            onClick={() => removeItem(item.product.id)}
                            aria-label={`Eliminar ${item.product.name}`}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-4">
                          {/* Quantity */}
                          <div className="flex items-center border border-border">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-none"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              aria-label="Reducir cantidad"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-10 text-center text-sm">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-none"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              disabled={item.quantity >= item.product.stock}
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Price */}
                          <p className="font-semibold text-foreground">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order Summary */}
            <div className="mt-8 lg:col-span-5 lg:mt-0">
              <div className="sticky top-24 border border-border bg-card p-6">
                <h2 className="text-lg font-semibold">Resumen del pedido</h2>

                <dl className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd>{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-sm">
                    <dt className="text-muted-foreground">Envio</dt>
                    <dd>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</dd>
                  </div>
                  <div className="flex justify-between text-sm">
                    <dt className="text-muted-foreground">IVA (16%)</dt>
                    <dd>{formatPrice(tax)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-4 text-base font-semibold">
                    <dt>Total</dt>
                    <dd className="text-foreground">{formatPrice(total)}</dd>
                  </div>
                </dl>

                <Button asChild className="mt-6 w-full" size="lg">
                  <Link href="/checkout">Proceder al pago</Link>
                </Button>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Impuestos y envio calculados al finalizar
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
