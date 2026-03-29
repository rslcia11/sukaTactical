"use client"

import { useState } from "react"
import { mockOrders } from "@/lib/data/orders"
import { formatCurrency, formatDate } from "@/lib/utils/format"
import { Search, ChevronDown, ChevronUp, Package, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Image from "next/image"
import type { Order } from "@/types"
import { cn } from "@/lib/utils"

const statusColors: Record<string, string> = {
  pending: "border-amber-200 bg-amber-100 text-amber-800",
  processing: "border-blue-200 bg-blue-100 text-blue-800",
  shipped: "border-purple-200 bg-purple-100 text-purple-800",
  delivered: "border-green-200 bg-green-100 text-green-800",
  cancelled: "border-red-200 bg-red-100 text-red-800",
}

const statusLabels: Record<string, string> = {
  pending: "Pendiente",
  processing: "Procesando",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
}

export default function AdminPedidosPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [updatedOrder, setUpdatedOrder] = useState<string | null>(null)

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase())
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // H1: Visibility of system status - Show feedback on status change
  const updateOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId ? { ...o, status: newStatus } : o
      )
    )
    setUpdatedOrder(orderId)
    setTimeout(() => setUpdatedOrder(null), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Pedidos</h1>
        <p className="mt-1 text-muted-foreground">
          Gestiona los pedidos de tus clientes ({filteredOrders.length} de {orders.length})
        </p>
      </div>

      {/* Filters - H7: Flexibility and efficiency of use */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                placeholder="Buscar por numero o cliente..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 rounded-lg pl-10"
                aria-label="Buscar pedidos"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-10 w-full rounded-lg sm:w-48" aria-label="Filtrar por estado">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
                <SelectItem value="processing">Procesando</SelectItem>
                <SelectItem value="shipped">Enviado</SelectItem>
                <SelectItem value="delivered">Entregado</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4" role="list" aria-label="Lista de pedidos">
        {filteredOrders.map((order) => (
          <Card 
            key={order.id} 
            className={cn(
              "overflow-hidden border-border bg-card transition-all",
              updatedOrder === order.id && "ring-2 ring-green-500"
            )}
            role="listitem"
          >
            <CardContent className="p-0">
              {/* Order Header */}
              <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      setExpandedOrder(
                        expandedOrder === order.id ? null : order.id
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-expanded={expandedOrder === order.id}
                    aria-label={expandedOrder === order.id ? "Contraer detalles" : "Expandir detalles"}
                  >
                    {expandedOrder === order.id ? (
                      <ChevronUp className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                  <div>
                    <p className="font-medium text-foreground">
                      #{order.orderNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.customerName} - {formatDate(order.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="ml-12 flex items-center gap-4 sm:ml-0">
                  {/* Status change with feedback */}
                  {updatedOrder === order.id ? (
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Estado actualizado
                    </div>
                  ) : (
                    <Select
                      value={order.status}
                      onValueChange={(value) =>
                        updateOrderStatus(order.id, value as Order["status"])
                      }
                    >
                      <SelectTrigger className="w-40 rounded-lg" aria-label="Cambiar estado del pedido">
                        <Badge
                          variant="outline"
                          className={statusColors[order.status]}
                        >
                          {statusLabels[order.status]}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pendiente</SelectItem>
                        <SelectItem value="processing">Procesando</SelectItem>
                        <SelectItem value="shipped">Enviado</SelectItem>
                        <SelectItem value="delivered">Entregado</SelectItem>
                        <SelectItem value="cancelled">Cancelado</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                  <p className="min-w-24 text-right font-semibold text-foreground">
                    {formatCurrency(order.total)}
                  </p>
                </div>
              </div>

              {/* Expanded Details - H6: Recognition rather than recall */}
              {expandedOrder === order.id && (
                <div className="space-y-4 border-t border-border bg-muted/30 p-4">
                  {/* Items */}
                  <div>
                    <h4 className="mb-3 text-sm font-medium text-foreground">
                      Articulos ({order.items.length})
                    </h4>
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-4 rounded-lg border border-border bg-background p-3"
                        >
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                            <Image
                              src={item.image || "/images/placeholder.jpg"}
                              alt=""
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {item.quantity} x {formatCurrency(item.price)}
                            </p>
                          </div>
                          <p className="font-medium text-foreground">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 border-t border-border pt-4 md:grid-cols-2">
                    {/* Shipping Address */}
                    <div className="rounded-lg border border-border bg-background p-4">
                      <h4 className="mb-2 text-sm font-medium text-foreground">
                        Direccion de envio
                      </h4>
                      <address className="text-sm not-italic text-muted-foreground">
                        {order.shippingAddress.street}
                        <br />
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state}{" "}
                        {order.shippingAddress.zipCode}
                        <br />
                        {order.shippingAddress.country}
                      </address>
                    </div>

                    {/* Summary */}
                    <div className="rounded-lg border border-border bg-background p-4">
                      <h4 className="mb-2 text-sm font-medium text-foreground">
                        Resumen
                      </h4>
                      <dl className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Subtotal</dt>
                          <dd className="text-foreground">{formatCurrency(order.subtotal)}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-muted-foreground">Envio</dt>
                          <dd className="text-foreground">
                            {order.shipping === 0 ? "Gratis" : formatCurrency(order.shipping)}
                          </dd>
                        </div>
                        {order.tax > 0 && (
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Impuestos</dt>
                            <dd className="text-foreground">{formatCurrency(order.tax)}</dd>
                          </div>
                        )}
                        <div className="flex justify-between border-t border-border pt-1 font-semibold">
                          <dt className="text-foreground">Total</dt>
                          <dd className="text-foreground">{formatCurrency(order.total)}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {/* Empty state */}
        {filteredOrders.length === 0 && (
          <Card className="border-border bg-card">
            <CardContent className="p-12 text-center">
              <Package className="mx-auto h-12 w-12 text-muted-foreground/50" aria-hidden="true" />
              <p className="mt-4 font-medium text-foreground">No se encontraron pedidos</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Intenta ajustar los filtros de busqueda
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
