import type { Order, Address } from '@/types'
import { products } from './products'

const defaultAddress: Address = {
  id: 'addr-1',
  label: 'Casa',
  firstName: 'Carlos',
  lastName: 'Mendoza',
  address1: 'Av. Principal 123',
  city: 'Ciudad de México',
  state: 'CDMX',
  postalCode: '06600',
  country: 'México',
  phone: '+52 55 1234 5678',
  isDefault: true,
}

export const orders: Order[] = [
  {
    id: 'ord-001',
    orderNumber: 'SUKA-2024-0001',
    items: [
      {
        product: products[0],
        quantity: 1,
      },
      {
        product: products[2],
        quantity: 2,
      },
    ],
    subtotal: 449.97,
    shipping: 0,
    tax: 72.00,
    total: 521.97,
    status: 'delivered',
    shippingAddress: defaultAddress,
    billingAddress: defaultAddress,
    paymentMethod: 'Tarjeta terminada en 4242',
    createdAt: '2024-03-15T14:30:00Z',
    updatedAt: '2024-03-20T09:00:00Z',
    userId: 'user-1',
  },
  {
    id: 'ord-002',
    orderNumber: 'SUKA-2024-0002',
    items: [
      {
        product: products[1],
        quantity: 1,
      },
    ],
    subtotal: 159.99,
    shipping: 12.99,
    tax: 27.68,
    total: 200.66,
    status: 'shipped',
    shippingAddress: defaultAddress,
    billingAddress: defaultAddress,
    paymentMethod: 'Tarjeta terminada en 4242',
    createdAt: '2024-03-18T10:15:00Z',
    updatedAt: '2024-03-19T16:45:00Z',
    userId: 'user-1',
  },
  {
    id: 'ord-003',
    orderNumber: 'SUKA-2024-0003',
    items: [
      {
        product: products[5],
        quantity: 1,
      },
      {
        product: products[4],
        quantity: 1,
      },
    ],
    subtotal: 409.98,
    shipping: 0,
    tax: 65.60,
    total: 475.58,
    status: 'processing',
    shippingAddress: defaultAddress,
    billingAddress: defaultAddress,
    paymentMethod: 'Tarjeta terminada en 1234',
    createdAt: '2024-03-22T08:00:00Z',
    updatedAt: '2024-03-22T08:00:00Z',
    userId: 'user-1',
  },
]

export function getOrdersByUserId(userId: string): Order[] {
  return orders.filter((o) => o.userId === userId)
}

export function getOrderById(orderId: string): Order | undefined {
  return orders.find((o) => o.id === orderId)
}

export function getRecentOrders(limit: number = 5): Order[] {
  return [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}
