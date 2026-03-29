'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, ArrowLeft, AlertCircle, CheckCircle2, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Logo } from '@/components/layout/logo'
import { useAuth } from '@/lib/hooks/use-auth'
import { cn } from '@/lib/utils'

export default function RegistroPage() {
  const router = useRouter()
  const { register, isLoading } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  // Password validation rules - H5: Error prevention
  const passwordRules = [
    { label: 'Minimo 8 caracteres', valid: formData.password.length >= 8 },
    { label: 'Al menos una mayuscula', valid: /[A-Z]/.test(formData.password) },
    { label: 'Al menos un numero', valid: /[0-9]/.test(formData.password) },
  ]
  
  const passwordsMatch = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0
  const isPasswordValid = passwordRules.every(rule => rule.valid)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation - H5: Error prevention
    if (!formData.firstName || !formData.lastName) {
      setError('Por favor ingresa tu nombre completo.')
      return
    }

    if (!isPasswordValid) {
      setError('La contrasena no cumple con los requisitos.')
      return
    }

    if (!passwordsMatch) {
      setError('Las contrasenas no coinciden.')
      return
    }

    const result = await register(
      formData.email,
      formData.password,
      formData.firstName,
      formData.lastName
    )

    if (result) {
      setSuccess(true)
      setTimeout(() => {
        router.push('/cuenta')
      }, 1000)
    } else {
      setError('Error al crear la cuenta. Por favor intenta de nuevo.')
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel - Brand visual */}
      <div className="relative hidden border-r border-border bg-muted/30 lg:block lg:flex-1">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Logo size="lg" variant="dark" />
            <p className="mt-6 max-w-xs text-sm text-muted-foreground">
              Unete a nuestra comunidad y accede a ofertas exclusivas.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-accent" />
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          {/* Back link - H3: User control and freedom */}
          <Link 
            href="/" 
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver a la tienda
          </Link>

          <div className="mb-8">
            <Logo size="md" variant="dark" />
            <h1 className="mt-8 text-2xl font-semibold tracking-tight text-foreground">
              Crear cuenta
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Registrate para acceder a ofertas exclusivas y seguir tus pedidos
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Error message */}
            {error && (
              <div 
                className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
                role="alert"
              >
                <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Success message */}
            {success && (
              <div 
                className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-50 p-4 text-sm text-green-700"
                role="status"
              >
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span>Cuenta creada exitosamente. Redirigiendo...</span>
              </div>
            )}

            {/* Name fields */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-sm font-medium text-foreground">
                  Nombre
                </Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                  autoComplete="given-name"
                  className="h-11 rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-sm font-medium text-foreground">
                  Apellido
                </Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                  autoComplete="family-name"
                  className="h-11 rounded-lg"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Correo electronico
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                autoComplete="email"
                placeholder="tu@email.com"
                className="h-11 rounded-lg"
              />
            </div>

            {/* Password with requirements display - H1: Visibility of system status */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                Contrasena
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  autoComplete="new-password"
                  className="h-11 rounded-lg pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? 'Ocultar contrasena' : 'Mostrar contrasena'}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              
              {/* Password requirements - H9: Help users recognize errors */}
              {formData.password.length > 0 && (
                <ul className="mt-2 space-y-1" aria-label="Requisitos de contrasena">
                  {passwordRules.map((rule) => (
                    <li 
                      key={rule.label} 
                      className={cn(
                        "flex items-center gap-2 text-xs",
                        rule.valid ? "text-green-600" : "text-muted-foreground"
                      )}
                    >
                      {rule.valid ? (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <X className="h-3 w-3" aria-hidden="true" />
                      )}
                      {rule.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Confirm password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                Confirmar contrasena
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
                autoComplete="new-password"
                className={cn(
                  "h-11 rounded-lg",
                  formData.confirmPassword.length > 0 && (
                    passwordsMatch 
                      ? "border-green-500 focus:ring-green-500" 
                      : "border-destructive focus:ring-destructive"
                  )
                )}
              />
              {formData.confirmPassword.length > 0 && !passwordsMatch && (
                <p className="text-xs text-destructive">Las contrasenas no coinciden</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="h-11 w-full rounded-lg" 
              disabled={isLoading || success || !isPasswordValid}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Creando cuenta...
                </span>
              ) : success ? (
                'Redirigiendo...'
              ) : (
                'Crear cuenta'
              )}
            </Button>
          </form>

          {/* Terms - H10: Help and documentation */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Al registrarte, aceptas nuestros{' '}
            <Link href="/terminos" className="underline underline-offset-2 hover:text-foreground">
              Terminos y Condiciones
            </Link>{' '}
            y{' '}
            <Link href="/privacidad" className="underline underline-offset-2 hover:text-foreground">
              Politica de Privacidad
            </Link>
          </p>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Ya tienes cuenta?{' '}
            <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
              Iniciar sesion
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
