import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Truck, Shield, Headphones, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductCard } from '@/components/product/product-card'
import { SectionHeader } from '@/components/shared/section-header'
import { getFeaturedProducts, categories } from '@/lib/data/products'

const valueProps = [
  {
    icon: Truck,
    title: 'Envio Gratis',
    description: 'En pedidos mayores a $299',
  },
  {
    icon: Shield,
    title: 'Garantia',
    description: '12 meses en todos los productos',
  },
  {
    icon: Headphones,
    title: 'Soporte 24/7',
    description: 'Atencion personalizada',
  },
  {
    icon: Award,
    title: 'Calidad Premium',
    description: 'Materiales de grado militar',
  },
]

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section - Clean white background */}
        <section className="relative overflow-hidden border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-wider text-foreground">
                    Nueva Coleccion 2024
                  </span>
                </div>
                
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Equipamiento
                  <span className="block text-accent">Tactico Profesional</span>
                </h1>
                
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  Disenado para profesionales de la seguridad y fuerzas armadas. 
                  Materiales de grado militar con estandares de calidad excepcionales.
                </p>
                
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <Button 
                    asChild 
                    size="lg" 
                    className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Link href="/productos">
                      Ver Catalogo
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    size="lg"
                    className="border-border text-foreground hover:bg-muted"
                  >
                    <Link href="/nosotros">
                      Conocer Mas
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="relative aspect-square lg:aspect-[4/3]">
                <div className="absolute inset-0 rounded-lg border border-border bg-muted/50">
                  <Image
                    src="/images/categories/chalecos.jpg"
                    alt="Equipamiento tactico profesional"
                    fill
                    className="rounded-lg object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Props */}
        <section className="border-b border-border bg-muted/30 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {valueProps.map((prop) => (
                <div key={prop.title} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                    <prop.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{prop.title}</h3>
                    <p className="text-sm text-muted-foreground">{prop.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Categorias"
              subtitle="Explora nuestro catalogo completo de equipamiento tactico"
            />
            
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
              <Link
                href={`/productos?category=${categories[0].slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border lg:col-span-2 lg:row-span-2 lg:aspect-auto"
                aria-label={`Ver categoria ${categories[0].name}`}
              >
                <Image
                  src="/images/categories/chalecos.jpg"
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                  <h3 className="text-xl font-semibold text-white lg:text-2xl">{categories[0].name}</h3>
                  <p className="mt-2 text-sm text-white/70">{categories[0].description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                    Explorar
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
              
              {categories.slice(1, 4).map((category) => (
                <Link
                  key={category.id}
                  href={`/productos?category=${category.slug}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border"
                  aria-label={`Ver categoria ${category.name}`}
                >
                  <Image
                    src={category.image || '/images/placeholder.jpg'}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4 lg:p-6">
                    <h3 className="font-semibold text-white">{category.name}</h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent">
                      Ver mas
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="border-y border-border bg-muted/30 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <SectionHeader
                title="Productos Destacados"
                subtitle="Lo mejor de nuestro catalogo seleccionado para ti"
                align="left"
                className="mb-0"
              />
              <Button asChild variant="outline" className="hidden gap-2 border-border sm:inline-flex">
                <Link href="/productos">
                  Ver todos
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <div className="mt-8 text-center sm:hidden">
              <Button asChild variant="outline" className="border-border">
                <Link href="/productos">Ver todos los productos</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section - Clean bordered card */}
        <section className="bg-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl rounded-lg border border-border bg-muted/30 p-8 text-center lg:p-12">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Unete a la comunidad SUKA
              </h2>
              <p className="mt-4 text-muted-foreground">
                Recibe acceso anticipado a nuevos productos, ofertas exclusivas y 
                contenido especializado para profesionales.
              </p>
              <form className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <label htmlFor="email-subscribe" className="sr-only">
                  Correo electronico
                </label>
                <input
                  id="email-subscribe"
                  type="email"
                  placeholder="tu@email.com"
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent sm:max-w-xs"
                  required
                />
                <Button 
                  type="submit" 
                  className="h-12 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Suscribirme
                </Button>
              </form>
              <p className="mt-4 text-xs text-muted-foreground">
                Al suscribirte aceptas nuestra politica de privacidad.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
