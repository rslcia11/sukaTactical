"use client"

import { mockOrders } from "@/lib/data/orders"
import { mockProducts } from "@/lib/data/products"
import { formatCurrency } from "@/lib/utils/format"
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  AlertTriangle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  processing: "bg-blue-100 text-blue-800 border-blue-200",
  shipped: "bg-purple-100 text-purple-800 border-purple-200",
  delivered: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
}

const statusLabels: Record<string, string> = {
  pending: "Pendiente",
  processing: "Procesando",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
}

export default function AdminDashboardPage() {
  // Calculate stats
  const totalRevenue = mockOrders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0)

  const totalOrders = mockOrders.length
  const totalProducts = mockProducts.length
  const activeProducts = mockProducts.filter((p) => p.inStock).length
  const recentOrders = mockOrders.slice(0, 5)
  const lowStockProducts = mockProducts.filter((p) => p.stock <= 10).slice(0, 5)

  const stats = [
    {
      title: "Ingresos Totales",
      value: formatCurrency(totalRevenue),
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pedidos",
      value: totalOrders.toString(),
      change: "+8.2%",
      trend: "up" as const,
      icon: ShoppingCart,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Productos Activos",
      value: `${activeProducts}/${totalProducts}`,
      change: "+2",
      trend: "up" as const,
      icon: Package,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Clientes",
      value: "128",
      change: "-3.1%",
      trend: "down" as const,
      icon: Users,
      color: "bg-amber-50 text-amber-600",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header - H1: Visibility of system status */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Resumen general de tu tienda
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/productos">
            Gestionar productos
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>

      {/* Stats Grid - H8: Aesthetic and minimalist design */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}>
                  <stat.icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" aria-hidden="true" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" aria-hidden="true" />
                )}
                <span
                  className={`text-sm font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
                <span className="text-sm text-muted-foreground">
                  vs mes anterior
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders - H6: Recognition rather than recall */}
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Pedidos Recientes</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/pedidos">
                Ver todos
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full" role="table">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 pr-4 text-left text-sm font-medium text-muted-foreground">
                      Pedido
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Cliente
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Estado
                    </th>
                    <th className="py-3 pl-4 text-right text-sm font-medium text-muted-foreground">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-muted/50"
                    >
                      <td className="py-4 pr-4">
                        <span className="font-medium text-foreground">
                          #{order.orderNumber}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {order.customerName}
                      </td>
                      <td className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className={statusColors[order.status]}
                        >
                          {statusLabels[order.status]}
                        </Badge>
                      </td>
                      <td className="py-4 pl-4 text-right font-medium text-foreground">
                        {formatCurrency(order.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alert - H5: Error prevention */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" aria-hidden="true" />
              <CardTitle className="text-lg font-semibold">Stock Bajo</CardTitle>
            </div>
            <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
              {lowStockProducts.length}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3"
                >
                  <span className="text-sm font-medium text-foreground truncate max-w-[150px]">
                    {product.name}
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      product.stock === 0
                        ? "bg-red-100 text-red-800 border-red-200"
                        : "bg-amber-100 text-amber-800 border-amber-200"
                    }
                  >
                    {product.stock === 0 ? 'Agotado' : `${product.stock} uds`}
                  </Badge>
                </div>
              ))}
              {lowStockProducts.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  Todos los productos tienen stock suficiente
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Productos Mas Vendidos</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/productos">
              Ver catalogo
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {mockProducts
              .filter((p) => p.featured)
              .slice(0, 5)
              .map((product, index) => (
                <div
                  key={product.id}
                  className="flex flex-col items-center rounded-lg border border-border bg-muted/30 p-4 text-center"
                >
                  <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-foreground line-clamp-2">
                    {product.name}
                  </span>
                  <span className="mt-1 text-sm text-muted-foreground">
                    {formatCurrency(product.price)}
                  </span>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
