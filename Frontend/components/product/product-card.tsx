'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/hooks/use-cart'
import { formatPrice } from '@/lib/utils/format'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCart()
  const [isAdded, setIsAdded] = useState(false)
  
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price
  const discountPercentage = hasDiscount
    ? Math.round((1 - product.price / product.compareAtPrice!) * 100)
    : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    setIsAdded(true)
    // H1: Visibility of system status - Show feedback then reset
    setTimeout(() => setIsAdded(false), 1500)
  }

  return (
    <article className={cn('group relative', className)}>
      {/* Image container with consistent border radius */}
      <Link
        href={`/productos/${product.slug}`}
        className="relative block aspect-square overflow-hidden rounded-lg border border-border bg-muted"
        aria-label={`Ver ${product.name}`}
      >
        <Image
          src={product.images[0] || '/images/placeholder.jpg'}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        
        {/* Badges - H1: Visibility of system status */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {hasDiscount && (
            <span className="rounded bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
              -{discountPercentage}%
            </span>
          )}
          {product.stock < 5 && product.stock > 0 && (
            <span className="rounded bg-background/95 px-2 py-1 text-xs font-medium text-foreground">
              Ultimas unidades
            </span>
          )}
          {product.stock === 0 && (
            <span className="rounded bg-foreground px-2 py-1 text-xs font-medium text-background">
              Agotado
            </span>
          )}
        </div>

        {/* Quick add button with feedback state */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button
            size="sm"
            className={cn(
              "w-full gap-2 transition-colors",
              isAdded && "bg-green-600 hover:bg-green-600"
            )}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            aria-label={isAdded ? 'Producto anadido al carrito' : `Anadir ${product.name} al carrito`}
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Anadido
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Anadir al carrito
              </>
            )}
          </Button>
        </div>
      </Link>

      {/* Product info with clear hierarchy */}
      <div className="mt-4 space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {product.category.name}
        </p>
        <h3 className="font-medium leading-tight text-foreground">
          <Link
            href={`/productos/${product.slug}`}
            className="transition-colors hover:text-accent"
          >
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice!)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
