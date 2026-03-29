'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { Category } from '@/types'

interface ProductFiltersProps {
  categories: Category[]
  activeCategory?: string
  activeSort?: string
  minPrice?: string
  maxPrice?: string
  mobile?: boolean
}

const sortOptions = [
  { value: 'featured', label: 'Destacados' },
  { value: 'newest', label: 'Mas recientes' },
  { value: 'price-asc', label: 'Precio: Menor a Mayor' },
  { value: 'price-desc', label: 'Precio: Mayor a Menor' },
  { value: 'name-asc', label: 'Nombre: A-Z' },
  { value: 'name-desc', label: 'Nombre: Z-A' },
]

const priceRanges = [
  { label: 'Todos los precios', min: '', max: '' },
  { label: 'Menos de $100', min: '', max: '100' },
  { label: '$100 - $200', min: '100', max: '200' },
  { label: '$200 - $300', min: '200', max: '300' },
  { label: 'Mas de $300', min: '300', max: '' },
]

function FiltersContent({
  categories,
  activeCategory,
  activeSort,
  minPrice,
  maxPrice,
  onFilterChange,
}: ProductFiltersProps & { onFilterChange: (key: string, value: string) => void }) {
  const activePriceRange = priceRanges.find(
    (r) => r.min === (minPrice || '') && r.max === (maxPrice || '')
  )

  return (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Categorias
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => onFilterChange('category', '')}
            className={cn(
              'block w-full text-left text-sm transition-colors hover:text-primary',
              !activeCategory ? 'text-primary font-medium' : 'text-foreground'
            )}
          >
            Todas las categorias
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onFilterChange('category', category.slug)}
              className={cn(
                'block w-full text-left text-sm transition-colors hover:text-primary',
                activeCategory === category.slug ? 'text-primary font-medium' : 'text-foreground'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Precio
        </h3>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range.label}
              onClick={() => {
                onFilterChange('minPrice', range.min)
                onFilterChange('maxPrice', range.max)
              }}
              className={cn(
                'block w-full text-left text-sm transition-colors hover:text-primary',
                activePriceRange?.label === range.label
                  ? 'text-primary font-medium'
                  : 'text-foreground'
              )}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Ordenar por
        </h3>
        <Select
          value={activeSort || 'featured'}
          onValueChange={(value) => onFilterChange('sort', value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

export function ProductFilters(props: ProductFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const handleFilterChange = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      router.push(`${pathname}?${params.toString()}`)
    },
    [router, pathname, searchParams]
  )

  const clearFilters = useCallback(() => {
    router.push(pathname)
  }, [router, pathname])

  const hasActiveFilters =
    props.activeCategory || props.minPrice || props.maxPrice || props.activeSort

  if (props.mobile) {
    return (
      <div className="flex items-center gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filtros
              {hasActiveFilters && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  !
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full max-w-xs">
            <SheetHeader>
              <SheetTitle>Filtros</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FiltersContent {...props} onFilterChange={handleFilterChange} />
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  className="mt-6 w-full gap-2"
                  onClick={() => {
                    clearFilters()
                    setOpen(false)
                  }}
                >
                  <X className="h-4 w-4" />
                  Limpiar filtros
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>

        <Select
          value={props.activeSort || 'featured'}
          onValueChange={(value) => handleFilterChange('sort', value)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Ordenar" />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    )
  }

  return (
    <div className="sticky top-20">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filtros</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={clearFilters}>
            <X className="h-3 w-3" />
            Limpiar
          </Button>
        )}
      </div>
      <div className="mt-6">
        <FiltersContent {...props} onFilterChange={handleFilterChange} />
      </div>
    </div>
  )
}
