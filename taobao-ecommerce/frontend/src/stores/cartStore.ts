import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@/types'
import { cartApi } from '@/api'

interface CartState {
  items: CartItem[]
  isLoading: boolean
  
  fetchCart: () => Promise<void>
  addItem: (productId: string, quantity?: number) => Promise<void>
  updateQuantity: (id: string, quantity: number) => Promise<void>
  removeItem: (id: string) => Promise<void>
  toggleSelect: (id: string) => void
  selectAll: (selected: boolean) => void
  clearCart: () => void
  getSelectedItems: () => CartItem[]
  getTotalPrice: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      fetchCart: async () => {
        set({ isLoading: true })
        try {
          const res = await cartApi.getCart()
          set({ items: res.data, isLoading: false })
        } catch {
          set({ isLoading: false })
        }
      },

      addItem: async (productId: string, quantity = 1) => {
        try {
          const res = await cartApi.addItem({ productId, quantity })
          set((state) => {
            const existing = state.items.find((i) => i.productId === productId)
            if (existing) {
              return {
                items: state.items.map((i) =>
                  i.productId === productId
                    ? { ...i, quantity: i.quantity + quantity }
                    : i
                ),
              }
            }
            return { items: [...state.items, res.data] }
          })
        } catch (error) {
          console.error('Failed to add item to cart:', error)
        }
      },

      updateQuantity: async (id: string, quantity: number) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        }))
        try {
          await cartApi.updateItem(id, { quantity })
        } catch (error) {
          console.error('Failed to update quantity:', error)
        }
      },

      removeItem: async (id: string) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }))
        try {
          await cartApi.removeItem(id)
        } catch (error) {
          console.error('Failed to remove item:', error)
        }
      },

      toggleSelect: (id: string) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, selected: !i.selected } : i
          ),
        }))
      },

      selectAll: (selected: boolean) => {
        set((state) => ({
          items: state.items.map((i) => ({ ...i, selected })),
        }))
      },

      clearCart: () => {
        set({ items: [] })
      },

      getSelectedItems: () => {
        return get().items.filter((i) => i.selected)
      },

      getTotalPrice: () => {
        return get()
          .items.filter((i) => i.selected)
          .reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0)
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)
