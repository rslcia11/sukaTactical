'use client'

import { useState } from 'react'
import { ShoppingBag, Minus, Plus, Check, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { useCart } from '@/lib/hooks/use-cart'
import { formatPrice } from '@/lib/utils/format'
import { SHIPPING_THRESHOLD } from '@/lib/utils/constants'
import { cn } from '@/lib/utils'
import type { Product, ProductVariant } from '@/types'

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants?.[0] || null
  )
  const [isAdded, setIsAdded] = useState(false)

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price
  const discountPercentage = hasDiscount
    ? Math.round((1 - product.price / product.compareAtPrice!) * 100)
    : 0

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariant ? [selectedVariant] : undefined)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const colorVariants = product.variants?.filter((v) => v.type === 'color') || []

  return (
    <div className="mt-8 lg:mt-0">
      {/* Category */}
      <p className="text-sm uppercase tracking-wider text-muted-foreground">
        {product.category.name}
      </p>

      {/* Name */}
      <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        {product.name}
      </h1>

      {/* Price */}
      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-2xl font-semibold text-primary">
          {formatPrice(product.price)}
        </span>
        {hasDiscount && (
          <>
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice!)}
            </span>
            <span className="bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
              -{discountPercentage}%
            </span>
          </>
        )}
      </div>

      {/* Short description */}
      <p className="mt-4 leading-relaxed text-muted-foreground">
        {product.shortDescription}
      </p>

      {/* Color variants */}
      {colorVariants.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">
            Color: <span className="text-muted-foreground">{selectedVariant?.name}</span>
          </p>
          <div className="flex gap-2">
            {colorVariants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => setSelectedVariant(variant)}
                className={cn(
                  'relative h-10 w-10 border-2 transition-all',
                  selectedVariant?.id === variant.id
                    ? 'border-primary'
                    : 'border-transparent hover:border-border'
                )}
                style={{ backgroundColor: variant.value }}
                aria-label={variant.name}
                title={variant.name}
              >
                {selectedVariant?.id === variant.id && (
                  <Check
                    className={cn(
                      'absolute inset-0 m-auto h-4 w-4',
                      variant.value === '#1a1a1a' ? 'text-white' : 'text-black'
                    )}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity and Add to Cart */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <div className="flex items-center border border-border">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-none"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
            aria-label="Reducir cantidad"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-16 text-center">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-none"
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            disabled={quantity >= product.stock}
            aria-label="Aumentar cantidad"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <Button
          className="flex-1 gap-2"
          size="lg"
          onClick={handleAddToCart}
          disabled={product.stock === 0 || isAdded}
        >
          {isAdded ? (
            <>
              <Check className="h-5 w-5" />
              Agregado
            </>
          ) : (
            <>
              <ShoppingBag className="h-5 w-5" />
              {product.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
            </>
          )}
        </Button>
      </div>

      {/* Stock status */}
      {product.stock > 0 && product.stock < 10 && (
        <p className="mt-3 text-sm text-muted-foreground">
          Solo quedan <span className="font-medium text-primary">{product.stock}</span> unidades
        </p>
      )}

      {/* Free shipping notice */}
      <div className="mt-6 flex items-center gap-3 border border-border bg-muted/30 p-4">
        <Truck className="h-5 w-5 text-primary" />
        <div className="text-sm">
          <p className="font-medium">Envio gratis</p>
          <p className="text-muted-foreground">
            En pedidos mayores a {formatPrice(SHIPPING_THRESHOLD)}
          </p>
        </div>
      </div>

      {/* Specifications Accordion */}
      <Accordion type="single" collapsible className="mt-8">
        <AccordionItem value="description">
          <AccordionTrigger className="text-sm font-medium uppercase tracking-wider">
            Descripcion
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="specifications">
          <AccordionTrigger className="text-sm font-medium uppercase tracking-wider">
            Especificaciones
          </AccordionTrigger>
          <AccordionContent>
            <dl className="space-y-3">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
              <div className="flex justify-between text-sm">
                <dt className="text-muted-foreground">SKU</dt>
                <dd className="font-medium">{product.sku}</dd>
              </div>
            </dl>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="shipping">
          <AccordionTrigger className="text-sm font-medium uppercase tracking-wider">
            Envio y Devoluciones
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                Envio estandar: 3-5 dias habiles. Envio express disponible al momento del checkout.
              </p>
              <p>
                Aceptamos devoluciones dentro de los 30 dias posteriores a la compra. 
                El producto debe estar en su empaque original y sin usar.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
