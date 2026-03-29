'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Logo } from '@/components/layout/logo'
import { useAuth } from '@/lib/hooks/use-auth'

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    // Basic validation - H5: Error prevention
    if (!formData.email || !formData.password) {
      setError('Por favor completa todos los campos.')
      return
    }

    const result = await login(formData.email, formData.password)
    if (result) {
      setSuccess(true)
      // H1: Visibility of system status - show success before redirect
      setTimeout(() => {
        router.push('/cuenta')
      }, 500)
    } else {
      setError('Credenciales incorrectas. Por favor verifica tu email y contrasena.')
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel - Form */}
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
              Iniciar sesion
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Ingresa tus credenciales para acceder a tu cuenta
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Error message - H9: Help users recognize, diagnose, and recover from errors */}
            {error && (
              <div 
                className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
                role="alert"
                aria-live="polite"
              >
                <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Success message - H1: Visibility of system status */}
            {success && (
              <div 
                className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-50 p-4 text-sm text-green-700"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span>Inicio de sesion exitoso. Redirigiendo...</span>
              </div>
            )}

            {/* Email field with proper labeling - H6: Recognition rather than recall */}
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
                className="h-11 rounded-lg border-border bg-background"
                aria-describedby="email-hint"
              />
            </div>

            {/* Password field with toggle - H7: Flexibility and efficiency of use */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Contrasena
                </Label>
                <Link
                  href="/recuperar"
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground hover:underline"
                >
                  Olvidaste tu contrasena?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  autoComplete="current-password"
                  className="h-11 rounded-lg border-border bg-background pr-11"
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
            </div>

            {/* Submit button with loading state - H1: Visibility of system status */}
            <Button 
              type="submit" 
              className="h-11 w-full rounded-lg" 
              disabled={isLoading || success}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
                  Ingresando...
                </span>
              ) : success ? (
                'Redirigiendo...'
              ) : (
                'Iniciar sesion'
              )}
            </Button>
          </form>

          {/* Register link - clear path to alternative */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            No tienes cuenta?{' '}
            <Link href="/registro" className="font-medium text-foreground underline-offset-4 hover:underline">
              Crear cuenta
            </Link>
          </p>

          {/* Demo credentials - H10: Help and documentation */}
          <div className="mt-8 rounded-lg border border-border bg-muted/50 p-4">
            <p className="text-xs font-medium text-foreground">Credenciales de prueba</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Usa cualquier email y contrasena para probar el sistema.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Para acceder como admin: <span className="font-medium text-foreground">admin@suka.com</span>
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Brand visual */}
      <div className="relative hidden border-l border-border bg-muted/30 lg:block lg:flex-1">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Logo size="lg" variant="dark" />
            <p className="mt-6 max-w-xs text-sm text-muted-foreground">
              Equipamiento tactico de grado profesional para quienes exigen lo mejor.
            </p>
          </div>
        </div>
        {/* Decorative accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-accent" />
      </div>
    </div>
  )
}
