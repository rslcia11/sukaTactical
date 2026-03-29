'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Check, CreditCard, Truck, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Header } from '@/components/layout/header'
import { useCart } from '@/lib/hooks/use-cart'
import { formatPrice } from '@/lib/utils/format'
import { cn } from '@/lib/utils'

type Step = 'contact' | 'shipping' | 'payment'

const steps: { id: Step; label: string; icon: React.ElementType }[] = [
  { id: 'contact', label: 'Contacto', icon: User },
  { id: 'shipping', label: 'Envio', icon: Truck },
  { id: 'payment', label: 'Pago', icon: CreditCard },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, shipping, tax, total, clearCart } = useCart()
  const [currentStep, setCurrentStep] = useState<Step>('contact')
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNextStep = () => {
    if (currentStep === 'contact') setCurrentStep('shipping')
    else if (currentStep === 'shipping') setCurrentStep('payment')
  }

  const handlePrevStep = () => {
    if (currentStep === 'payment') setCurrentStep('shipping')
    else if (currentStep === 'shipping') setCurrentStep('contact')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep !== 'payment') {
      handleNextStep()
      return
    }

    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    clearCart()
    router.push('/checkout/confirmacion')
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
          <h1 className="text-2xl font-semibold">Tu carrito esta vacio</h1>
          <p className="mt-2 text-muted-foreground">
            Anade productos antes de proceder al checkout
          </p>
          <Button asChild className="mt-8">
            <Link href="/productos">Ver Productos</Link>
          </Button>
        </main>
      </div>
    )
  }

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/carrito" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ChevronLeft className="h-4 w-4" />
            Volver al carrito
          </Link>
          <Link href="/" className="text-lg font-semibold tracking-tight">
            SUKA<span className="text-primary">TACTICAL</span>
          </Link>
          <div className="w-24" />
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            {/* Checkout Form */}
            <div className="lg:col-span-7">
              {/* Steps */}
              <nav className="mb-8" aria-label="Pasos del checkout">
                <ol className="flex items-center">
                  {steps.map((step, index) => (
                    <li key={step.id} className="flex items-center">
                      <div
                        className={cn(
                          'flex items-center gap-2',
                          index <= currentStepIndex ? 'text-foreground' : 'text-muted-foreground'
                        )}
                      >
                        <span
                          className={cn(
                            'flex h-8 w-8 items-center justify-center border text-sm',
                            index < currentStepIndex
                              ? 'border-primary bg-primary text-primary-foreground'
                              : index === currentStepIndex
                              ? 'border-primary'
                              : 'border-border'
                          )}
                        >
                          {index < currentStepIndex ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <step.icon className="h-4 w-4" />
                          )}
                        </span>
                        <span className="hidden text-sm font-medium sm:inline">{step.label}</span>
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={cn(
                            'mx-4 h-px w-8 sm:w-16',
                            index < currentStepIndex ? 'bg-primary' : 'bg-border'
                          )}
                        />
                      )}
                    </li>
                  ))}
                </ol>
              </nav>

              <form onSubmit={handleSubmit}>
                {/* Contact Step */}
                {currentStep === 'contact' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold">Informacion de contacto</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="phone">Telefono</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Shipping Step */}
                {currentStep === 'shipping' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold">Direccion de envio</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="firstName">Nombre</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Apellido</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="address">Direccion</Label>
                        <Input
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city">Ciudad</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">Estado</Label>
                        <Input
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="postalCode">Codigo Postal</Label>
                        <Input
                          id="postalCode"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Step */}
                {currentStep === 'payment' && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold">Metodo de pago</h2>
                    <div className="grid gap-4">
                      <div>
                        <Label htmlFor="cardName">Nombre en la tarjeta</Label>
                        <Input
                          id="cardName"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardNumber">Numero de tarjeta</Label>
                        <Input
                          id="cardNumber"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="cardExpiry">Fecha de expiracion</Label>
                          <Input
                            id="cardExpiry"
                            name="cardExpiry"
                            placeholder="MM/AA"
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            required
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cardCvc">CVC</Label>
                          <Input
                            id="cardCvc"
                            name="cardCvc"
                            placeholder="123"
                            value={formData.cardCvc}
                            onChange={handleInputChange}
                            required
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="mt-8 flex items-center justify-between">
                  {currentStep !== 'contact' ? (
                    <Button type="button" variant="ghost" onClick={handlePrevStep}>
                      Anterior
                    </Button>
                  ) : (
                    <div />
                  )}
                  <Button type="submit" disabled={isProcessing}>
                    {currentStep === 'payment'
                      ? isProcessing
                        ? 'Procesando...'
                        : `Pagar ${formatPrice(total)}`
                      : 'Continuar'}
                  </Button>
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="mt-12 lg:col-span-5 lg:mt-0">
              <div className="sticky top-8 border border-border bg-card p-6">
                <h2 className="text-lg font-semibold">Resumen del pedido</h2>

                <ul className="mt-6 divide-y divide-border">
                  {items.map((item) => (
                    <li key={item.product.id} className="flex gap-4 py-4">
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden bg-muted">
                        <Image
                          src={item.product.images[0] || '/images/placeholder.jpg'}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center bg-primary text-xs font-medium text-primary-foreground">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.product.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.product.category.name}
                        </p>
                      </div>
                      <p className="text-sm font-medium">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 space-y-3 border-t border-border pt-6">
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
                  <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
                    <dt>Total</dt>
                    <dd className="text-primary">{formatPrice(total)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
