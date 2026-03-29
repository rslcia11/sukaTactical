"use client"

import Link from "next/link"
import { useAuth } from "@/lib/hooks/use-auth"
import { orders } from "@/lib/data/orders"
import { formatPrice, formatDate } from "@/lib/utils/format"
import { Package, MapPin, Settings, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  processing: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  shipped: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
}

const statusLabels: Record<string, string> = {
  pending: "Pendiente",
  processing: "Procesando",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
}

export default function CuentaPage() {
  const { user } = useAuth()

  if (!user) return null

  const userOrders = orders
    .filter((o) => o.userId === user.id)
    .slice(0, 3)

  const quickLinks = [
    {
      href: "/cuenta/pedidos",
      label: "Mis Pedidos",
      description: "Ver historial de pedidos",
      icon: Package,
    },
    {
      href: "/cuenta/direcciones",
      label: "Direcciones",
      description: "Gestionar direcciones de envío",
      icon: MapPin,
    },
    {
      href: "/cuenta/configuracion",
      label: "Configuración",
      description: "Actualizar datos personales",
      icon: Settings,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Hola, {user.firstName} {user.lastName}
              </h2>
              <p className="text-muted-foreground mt-1">{user.email}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Miembro desde</p>
              <p className="text-sm font-medium text-foreground">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="border-border bg-card hover:border-primary/50 transition-colors h-full">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <link.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{link.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {link.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            Pedidos Recientes
          </h3>
          <Link
            href="/cuenta/pedidos"
            className="text-sm text-primary hover:underline"
          >
            Ver todos
          </Link>
        </div>

        {userOrders.length > 0 ? (
          <div className="space-y-4">
            {userOrders.map((order) => (
              <Card key={order.id} className="border-border bg-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="font-medium text-foreground">
                          #{order.orderNumber}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge
                        variant="outline"
                        className={statusColors[order.status]}
                      >
                        {statusLabels[order.status]}
                      </Badge>
                      <p className="font-medium text-foreground">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-border bg-card">
            <CardContent className="p-8 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Aún no tienes pedidos realizados
              </p>
              <Link
                href="/productos"
                className="text-primary hover:underline text-sm mt-2 inline-block"
              >
                Explorar productos
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
