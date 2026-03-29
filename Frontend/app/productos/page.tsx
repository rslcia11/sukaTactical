import { Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductGrid } from '@/components/product/product-grid'
import { ProductFilters } from '@/components/product/product-filters'
import { products, categories } from '@/lib/data/products'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Catalogo de Productos',
  description: 'Explora nuestro catalogo completo de equipamiento tactico profesional. Chalecos, mochilas, accesorios y mas.',
}

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string
    minPrice?: string
    maxPrice?: string
    brand?: string
    sort?: string
    search?: string
  }>
}

function filterProducts(params: {
  category?: string
  minPrice?: string
  maxPrice?: string
  brand?: string
  sort?: string
  search?: string
}) {
  let filtered = [...products]

  // Filter by category
  if (params.category) {
    filtered = filtered.filter((p) => p.category.slug === params.category)
  }

  // Filter by price range
  if (params.minPrice) {
    filtered = filtered.filter((p) => p.price >= Number(params.minPrice))
  }
  if (params.maxPrice) {
    filtered = filtered.filter((p) => p.price <= Number(params.maxPrice))
  }

  // Filter by brand
  if (params.brand) {
    const brands = params.brand.split(',')
    filtered = filtered.filter((p) => brands.includes(p.brand))
  }

  // Search
  if (params.search) {
    const query = params.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.name.toLowerCase().includes(query)
    )
  }

  // Sort
  switch (params.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'name-asc':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'name-desc':
      filtered.sort((a, b) => b.name.localeCompare(a.name))
      break
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      break
    default:
      // Featured first
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  }

  return filtered
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const filteredProducts = filterProducts(params)
  const activeCategory = params.category
    ? categories.find((c) => c.slug === params.category)
    : null

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <div className="h-1 w-1 bg-accent" />
              <div className="h-px flex-1 bg-border" />
            </div>
            <h1 className="mt-4 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
              {activeCategory ? activeCategory.name : 'Todos los Productos'}
            </h1>
            {activeCategory?.description && (
              <p className="mt-2 text-center text-muted-foreground">
                {activeCategory.description}
              </p>
            )}
            <p className="mt-4 text-center text-sm text-muted-foreground">
              {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Filters Sidebar */}
            <aside className="hidden lg:block">
              <Suspense fallback={<div className="h-96 animate-pulse bg-muted" />}>
                <ProductFilters
                  categories={categories}
                  activeCategory={params.category}
                  activeSort={params.sort}
                  minPrice={params.minPrice}
                  maxPrice={params.maxPrice}
                />
              </Suspense>
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {/* Mobile Filters */}
              <div className="mb-6 lg:hidden">
                <Suspense fallback={<div className="h-12 animate-pulse bg-muted" />}>
                  <ProductFilters
                    categories={categories}
                    activeCategory={params.category}
                    activeSort={params.sort}
                    minPrice={params.minPrice}
                    maxPrice={params.maxPrice}
                    mobile
                  />
                </Suspense>
              </div>

              <ProductGrid products={filteredProducts} columns={3} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
