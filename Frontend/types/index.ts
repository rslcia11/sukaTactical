// Product Types
export interface Product {
  id: string
  slug: string
  name: string
  description: string
  shortDescription: string
  price: number
  compareAtPrice?: number
  images: string[]
  category: Category
  brand: string
  stock: number
  sku: string
  specifications: Specification[]
  variants?: ProductVariant[]
  featured: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductVariant {
  id: string
  name: string
  type: 'color' | 'size'
  value: string
  stock: number
  priceModifier: number
}

export interface Specification {
  label: string
  value: string
}

export interface Category {
  id: string
  slug: string
  name: string
  description?: string
  image?: string
}

// Cart Types
export interface CartItem {
  product: Product
  quantity: number
  selectedVariants?: ProductVariant[]
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  discountCode?: string
  discountAmount?: number
}

// Order Types
export interface Order {
  id: string
  orderNumber: string
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: OrderStatus
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: string
  createdAt: string
  updatedAt: string
  userId: string
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

// User Types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
  addresses: Address[]
  createdAt: string
  role: 'customer' | 'admin'
}

export interface Address {
  id: string
  label: string
  firstName: string
  lastName: string
  company?: string
  address1: string
  address2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone: string
  isDefault: boolean
}

// Auth Types
export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Filter Types
export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  brand?: string[]
  inStock?: boolean
  search?: string
  sortBy?: 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'newest'
}

// Admin Stats Types
export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  recentOrders: Order[]
  topProducts: { product: Product; sales: number }[]
  revenueByMonth: { month: string; revenue: number }[]
}
