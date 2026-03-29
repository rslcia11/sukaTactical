'use client'

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import type { Product, CartItem, ProductVariant } from '@/types'
import { TAX_RATE, SHIPPING_THRESHOLD } from '@/lib/utils/constants'

interface CartState {
  items: CartItem[]
  discountCode: string | null
  discountAmount: number
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number; variants?: ProductVariant[] } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'APPLY_DISCOUNT'; payload: { code: string; amount: number } }
  | { type: 'REMOVE_DISCOUNT' }
  | { type: 'CLEAR_CART' }

interface CartContextValue extends CartState {
  addItem: (product: Product, quantity?: number, variants?: ProductVariant[]) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  applyDiscount: (code: string, amount: number) => void
  removeDiscount: () => void
  clearCart: () => void
  totalItems: number
  subtotal: number
  shipping: number
  tax: number
  total: number
}

const CartContext = createContext<CartContextValue | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity, variants } = action.payload
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      )

      if (existingIndex > -1) {
        const newItems = [...state.items]
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
        }
        return { ...state, items: newItems }
      }

      return {
        ...state,
        items: [...state.items, { product, quantity, selectedVariants: variants }],
      }
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.product.id !== action.payload.productId),
      }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.product.id !== productId),
        }
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        ),
      }
    }

    case 'APPLY_DISCOUNT':
      return {
        ...state,
        discountCode: action.payload.code,
        discountAmount: action.payload.amount,
      }

    case 'REMOVE_DISCOUNT':
      return {
        ...state,
        discountCode: null,
        discountAmount: 0,
      }

    case 'CLEAR_CART':
      return {
        items: [],
        discountCode: null,
        discountAmount: 0,
      }

    default:
      return state
  }
}

const initialState: CartState = {
  items: [],
  discountCode: null,
  discountAmount: 0,
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const addItem = useCallback(
    (product: Product, quantity = 1, variants?: ProductVariant[]) => {
      dispatch({ type: 'ADD_ITEM', payload: { product, quantity, variants } })
    },
    []
  )

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId } })
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } })
  }, [])

  const applyDiscount = useCallback((code: string, amount: number) => {
    dispatch({ type: 'APPLY_DISCOUNT', payload: { code, amount } })
  }, [])

  const removeDiscount = useCallback(() => {
    dispatch({ type: 'REMOVE_DISCOUNT' })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const totals = useMemo(() => {
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : 12.99
    const taxableAmount = subtotal - state.discountAmount
    const tax = taxableAmount * TAX_RATE
    const total = subtotal + shipping + tax - state.discountAmount

    return { totalItems, subtotal, shipping, tax, total }
  }, [state.items, state.discountAmount])

  const value: CartContextValue = {
    ...state,
    ...totals,
    addItem,
    removeItem,
    updateQuantity,
    applyDiscount,
    removeDiscount,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
