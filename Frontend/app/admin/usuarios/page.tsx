"use client"

import { useState } from "react"
import { formatDate } from "@/lib/utils/format"
import { Search, MoreHorizontal, Mail, Shield, User as UserIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface AdminUser {
  id: string
  email: string
  firstName: string
  lastName: string
  role: "admin" | "customer"
  createdAt: string
  ordersCount: number
  totalSpent: number
}

const mockUsers: AdminUser[] = [
  {
    id: "1",
    email: "admin@sukatactical.com",
    firstName: "Admin",
    lastName: "User",
    role: "admin",
    createdAt: "2024-01-01",
    ordersCount: 0,
    totalSpent: 0,
  },
  {
    id: "2",
    email: "juan@email.com",
    firstName: "Juan",
    lastName: "García",
    role: "customer",
    createdAt: "2024-02-15",
    ordersCount: 5,
    totalSpent: 12500,
  },
  {
    id: "3",
    email: "maria@email.com",
    firstName: "María",
    lastName: "López",
    role: "customer",
    createdAt: "2024-03-10",
    ordersCount: 3,
    totalSpent: 8900,
  },
  {
    id: "4",
    email: "carlos@email.com",
    firstName: "Carlos",
    lastName: "Rodríguez",
    role: "customer",
    createdAt: "2024-04-01",
    ordersCount: 1,
    totalSpent: 2500,
  },
  {
    id: "5",
    email: "ana@email.com",
    firstName: "Ana",
    lastName: "Martínez",
    role: "customer",
    createdAt: "2024-05-20",
    ordersCount: 8,
    totalSpent: 22000,
  },
]

export default function AdminUsuariosPage() {
  const [users, setUsers] = useState<AdminUser[]>(mockUsers)
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  const toggleRole = (userId: string) => {
    setUsers(
      users.map((u) =>
        u.id === userId
          ? { ...u, role: u.role === "admin" ? "customer" : "admin" }
          : u
      )
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Usuarios</h1>
        <p className="text-muted-foreground mt-1">
          Gestiona los usuarios de la plataforma
        </p>
      </div>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Rol" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los roles</SelectItem>
                <SelectItem value="admin">Administradores</SelectItem>
                <SelectItem value="customer">Clientes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Usuario
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">
                  Rol
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                  Registrado
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                  Pedidos
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        {user.role === "admin" ? (
                          <Shield className="w-5 h-5 text-primary" />
                        ) : (
                          <UserIcon className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell">
                    <Badge
                      variant="outline"
                      className={
                        user.role === "admin"
                          ? "bg-primary/10 text-primary border-primary/20"
                          : "bg-muted text-muted-foreground border-border"
                      }
                    >
                      {user.role === "admin" ? "Admin" : "Cliente"}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 hidden lg:table-cell text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="py-3 px-4 hidden sm:table-cell text-muted-foreground">
                    {user.ordersCount}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Mail className="w-4 h-4 mr-2" />
                          Enviar email
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toggleRole(user.id)}>
                          <Shield className="w-4 h-4 mr-2" />
                          {user.role === "admin"
                            ? "Quitar admin"
                            : "Hacer admin"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">
              No se encontraron usuarios
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}
