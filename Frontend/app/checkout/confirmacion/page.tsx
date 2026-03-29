import Link from 'next/link'
import { CheckCircle, Package, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pedido Confirmado',
  description: 'Tu pedido ha sido procesado exitosamente.',
}

export default function ConfirmacionPage() {
  const orderNumber = `SUKA-${Date.now().toString().slice(-8)}`

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          {/* Success Icon */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle className="h-10 w-10 text-primary" />
          </div>

          {/* Message */}
          <h1 className="mt-6 text-2xl font-semibold sm:text-3xl">
            Pedido Confirmado
          </h1>
          <p className="mt-3 text-muted-foreground">
            Gracias por tu compra. Hemos recibido tu pedido y lo estamos procesando.
          </p>

          {/* Order Number */}
          <div className="mt-8 border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Numero de pedido</p>
            <p className="mt-1 text-lg font-semibold tracking-wider">{orderNumber}</p>
          </div>

          {/* Next Steps */}
          <div className="mt-8 space-y-4 text-left">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center border border-border">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Confirmacion por email</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Recibiras un email con los detalles de tu pedido y el numero de seguimiento.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col gap-3">
            <Button asChild className="gap-2">
              <Link href="/cuenta/pedidos">
                Ver mis pedidos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/productos">Seguir comprando</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
