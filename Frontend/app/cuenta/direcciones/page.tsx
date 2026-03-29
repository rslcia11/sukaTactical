"use client"

import { useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { MapPin, Plus, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Address {
  id: string
  name: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  isDefault: boolean
}

const initialAddresses: Address[] = [
  {
    id: "1",
    name: "Casa",
    street: "Calle Principal 123",
    city: "Ciudad de México",
    state: "CDMX",
    zipCode: "06600",
    country: "México",
    phone: "+52 55 1234 5678",
    isDefault: true,
  },
  {
    id: "2",
    name: "Oficina",
    street: "Av. Reforma 456, Piso 8",
    city: "Ciudad de México",
    state: "CDMX",
    zipCode: "06500",
    country: "México",
    phone: "+52 55 8765 4321",
    isDefault: false,
  },
]

export default function DireccionesPage() {
  const { user } = useAuth()
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)

  if (!user) return null

  const handleDelete = (id: string) => {
    setAddresses(addresses.filter((a) => a.id !== id))
  }

  const handleSetDefault = (id: string) => {
    setAddresses(
      addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }))
    )
  }

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const newAddress: Address = {
      id: editingAddress?.id || Date.now().toString(),
      name: formData.get("name") as string,
      street: formData.get("street") as string,
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      zipCode: formData.get("zipCode") as string,
      country: formData.get("country") as string,
      phone: formData.get("phone") as string,
      isDefault: editingAddress?.isDefault || addresses.length === 0,
    }

    if (editingAddress) {
      setAddresses(addresses.map((a) => (a.id === editingAddress.id ? newAddress : a)))
    } else {
      setAddresses([...addresses, newAddress])
    }

    setIsDialogOpen(false)
    setEditingAddress(null)
  }

  const openEditDialog = (address: Address) => {
    setEditingAddress(address)
    setIsDialogOpen(true)
  }

  const openNewDialog = () => {
    setEditingAddress(null)
    setIsDialogOpen(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">
          Mis Direcciones
        </h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingAddress ? "Editar dirección" : "Nueva dirección"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ej: Casa, Oficina"
                  defaultValue={editingAddress?.name}
                  required
                />
              </div>
              <div>
                <Label htmlFor="street">Calle y número</Label>
                <Input
                  id="street"
                  name="street"
                  placeholder="Calle Principal 123"
                  defaultValue={editingAddress?.street}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">Ciudad</Label>
                  <Input
                    id="city"
                    name="city"
                    defaultValue={editingAddress?.city}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">Estado</Label>
                  <Input
                    id="state"
                    name="state"
                    defaultValue={editingAddress?.state}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="zipCode">Código postal</Label>
                  <Input
                    id="zipCode"
                    name="zipCode"
                    defaultValue={editingAddress?.zipCode}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="country">País</Label>
                  <Input
                    id="country"
                    name="country"
                    defaultValue={editingAddress?.country || "México"}
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="phone">Teléfono</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  defaultValue={editingAddress?.phone}
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1">
                  Guardar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {addresses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <Card key={address.id} className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">
                      {address.name}
                    </h3>
                    {address.isDefault && (
                      <Badge variant="outline" className="text-xs">
                        Predeterminada
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEditDialog(address)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    {!address.isDefault && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => handleDelete(address.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {address.street}
                  <br />
                  {address.city}, {address.state} {address.zipCode}
                  <br />
                  {address.country}
                  <br />
                  {address.phone}
                </p>
                {!address.isDefault && (
                  <Button
                    variant="link"
                    size="sm"
                    className="px-0 h-auto mt-3 text-primary"
                    onClick={() => handleSetDefault(address.id)}
                  >
                    Establecer como predeterminada
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="p-12 text-center">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              No tienes direcciones guardadas
            </h3>
            <p className="text-muted-foreground mb-4">
              Agrega una dirección para agilizar tus compras
            </p>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar dirección
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
