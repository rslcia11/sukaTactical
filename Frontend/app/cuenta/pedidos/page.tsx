"use client"

import { useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { mockOrders } from "@/lib/data/orders"
import { formatCurrency, formatDate } from "@/lib/utils/format"
import { Package, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"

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

export default function PedidosPage() {
  const { user } = useAuth()
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)

  if (!user) return null

  const userOrders = mockOrders.filter((o) => o.userId === user.id)

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Mis Pedidos</h2>

      {userOrders.length > 0 ? (
        <div className="space-y-4">
          {userOrders.map((order) => (
            <Card key={order.id} className="border-border bg-card overflow-hidden">
              <CardContent className="p-0">
                {/* Order Header */}
                <button
                  onClick={() =>
                    setExpandedOrder(
                      expandedOrder === order.id ? null : order.id
                    )
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div>
                      <p className="font-medium text-foreground">
                        #{order.orderNumber}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(order.createdAt)} -{" "}
                        {order.items.length} artículo
                        {order.items.length > 1 ? "s" : ""}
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
                      {formatCurrency(order.total)}
                    </p>
                    {expandedOrder === order.id ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Order Details */}
                {expandedOrder === order.id && (
                  <div className="border-t border-border p-4 space-y-4">
                    {/* Items */}
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-4"
                        >
                          <div className="w-16 h-16 bg-muted rounded-md overflow-hidden relative">
                            <Image
                              src={item.image || "/images/placeholder.jpg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">
                              {item.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Cantidad: {item.quantity}
                            </p>
                          </div>
                          <p className="font-medium text-foreground">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Summary */}
                    <div className="border-t border-border pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="text-foreground">
                          {formatCurrency(order.subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Envío</span>
                        <span className="text-foreground">
                          {order.shipping === 0
                            ? "Gratis"
                            : formatCurrency(order.shipping)}
                        </span>
                      </div>
                      {order.tax > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Impuestos
                          </span>
                          <span className="text-foreground">
                            {formatCurrency(order.tax)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between font-medium pt-2 border-t border-border">
                        <span className="text-foreground">Total</span>
                        <span className="text-foreground">
                          {formatCurrency(order.total)}
                        </span>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="border-t border-border pt-4">
                      <p className="text-sm font-medium text-foreground mb-2">
                        Dirección de envío
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {order.shippingAddress.street}
                        <br />
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state}{" "}
                        {order.shippingAddress.zipCode}
                        <br />
                        {order.shippingAddress.country}
                      </p>
                    </div>

                    {/* Actions */}
                    {order.status === "shipped" && order.trackingNumber && (
                      <div className="border-t border-border pt-4">
                        <Button variant="outline" size="sm">
                          Rastrear envío: {order.trackingNumber}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="p-12 text-center">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              No tienes pedidos
            </h3>
            <p className="text-muted-foreground mb-4">
              Cuando realices una compra, aparecerá aquí
            </p>
            <Button asChild>
              <a href="/productos">Explorar productos</a>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
