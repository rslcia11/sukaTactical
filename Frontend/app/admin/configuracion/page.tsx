"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Check } from "lucide-react"

export default function AdminConfiguracionPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsSaving(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Configuración
        </h1>
        <p className="text-muted-foreground mt-1">
          Configura los ajustes de tu tienda
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-500 px-4 py-3 rounded-md flex items-center gap-2">
          <Check className="w-4 h-4" />
          Configuración guardada correctamente
        </div>
      )}

      {/* General Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Información General</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="storeName">Nombre de la tienda</Label>
              <Input
                id="storeName"
                defaultValue="SUKA Tactical"
              />
            </div>
            <div>
              <Label htmlFor="storeDescription">Descripción</Label>
              <Textarea
                id="storeDescription"
                defaultValue="Equipamiento táctico de alta calidad para profesionales y entusiastas."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="storeEmail">Email de contacto</Label>
                <Input
                  id="storeEmail"
                  type="email"
                  defaultValue="contacto@sukatactical.com"
                />
              </div>
              <div>
                <Label htmlFor="storePhone">Teléfono</Label>
                <Input
                  id="storePhone"
                  type="tel"
                  defaultValue="+52 55 1234 5678"
                />
              </div>
            </div>
            <div className="pt-2">
              <Button type="submit" disabled={isSaving}>
                {isSaving ? "Guardando..." : "Guardar cambios"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Shipping Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Envío</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Envío gratis</p>
              <p className="text-sm text-muted-foreground">
                Activar envío gratis en compras mayores al mínimo
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div>
            <Label htmlFor="freeShippingMin">
              Mínimo para envío gratis (MXN)
            </Label>
            <Input
              id="freeShippingMin"
              type="number"
              defaultValue="1500"
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="shippingCost">Costo de envío estándar (MXN)</Label>
            <Input
              id="shippingCost"
              type="number"
              defaultValue="99"
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Payment Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Pagos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">
                Pago contra entrega
              </p>
              <p className="text-sm text-muted-foreground">
                Permitir pago al recibir el pedido
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">
                Transferencia bancaria
              </p>
              <p className="text-sm text-muted-foreground">
                Permitir pago por transferencia
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Tarjeta de crédito</p>
              <p className="text-sm text-muted-foreground">
                Pago con tarjeta (requiere Stripe)
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Notificaciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">
                Notificar nuevos pedidos
              </p>
              <p className="text-sm text-muted-foreground">
                Recibir email cuando haya un nuevo pedido
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Alerta de stock bajo</p>
              <p className="text-sm text-muted-foreground">
                Notificar cuando un producto tenga bajo stock
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div>
            <Label htmlFor="lowStockThreshold">
              Umbral de stock bajo
            </Label>
            <Input
              id="lowStockThreshold"
              type="number"
              defaultValue="10"
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
