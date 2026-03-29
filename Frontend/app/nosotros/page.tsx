import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Shield, Target, Users, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SectionHeader } from '@/components/shared/section-header'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'Conoce la historia y valores de SUKA Tactical. Equipamiento tactico profesional de grado militar.',
}

const values = [
  {
    icon: Shield,
    title: 'Calidad Sin Compromiso',
    description: 'Utilizamos materiales de grado militar y procesos de manufactura rigurosos para garantizar la durabilidad de cada producto.',
  },
  {
    icon: Target,
    title: 'Precision en Cada Detalle',
    description: 'Cada costura, cada componente y cada acabado es revisado minuciosamente para cumplir con los mas altos estandares.',
  },
  {
    icon: Users,
    title: 'Enfoque en el Usuario',
    description: 'Disenamos pensando en las necesidades reales de profesionales de seguridad y fuerzas armadas.',
  },
  {
    icon: Award,
    title: 'Innovacion Constante',
    description: 'Investigamos y desarrollamos continuamente para ofrecer soluciones tacticas de vanguardia.',
  },
]

const stats = [
  { value: '10+', label: 'Anos de experiencia' },
  { value: '50K+', label: 'Clientes satisfechos' },
  { value: '500+', label: 'Productos' },
  { value: '99%', label: 'Satisfaccion' },
]

export default function NosotrosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 border border-border px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Sobre Nosotros
                  </span>
                </div>
                
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  Equipamiento tactico
                  <span className="block text-primary">de confianza</span>
                </h1>
                
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  SUKA Tactical nace de la pasion por el equipamiento de alta calidad y 
                  la necesidad de proporcionar soluciones confiables a profesionales de 
                  la seguridad, fuerzas armadas y entusiastas del sector tactico.
                </p>
                
                <p className="mt-4 text-muted-foreground">
                  Nuestra mision es ofrecer productos que combinen funcionalidad, 
                  durabilidad y diseno, respaldados por materiales de grado militar 
                  y un servicio al cliente excepcional.
                </p>
                
                <Button asChild className="mt-8 gap-2">
                  <Link href="/productos">
                    Explorar Productos
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <div className="relative aspect-square lg:aspect-auto">
                <div className="absolute inset-0 border border-border" />
                <div className="absolute inset-4 border border-primary/30" />
                <Image
                  src="/images/categories/chalecos.jpg"
                  alt="Equipamiento SUKA Tactical"
                  fill
                  className="object-cover p-8"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Nuestros Valores"
              subtitle="Los principios que guian cada decision y cada producto que creamos"
            />
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div key={value.title} className="group">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center border border-border bg-muted/50 transition-colors group-hover:border-primary">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-muted/30 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Listo para equiparte?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Explora nuestro catalogo y encuentra el equipamiento perfecto para tus necesidades.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <Link href="/productos">Ver Catalogo</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="mailto:contacto@sukatactical.com">Contactar</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
