import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cart, CartItem, Product } from '../types';

interface CartState {
  cart: Cart | null;
  items: CartItem[];
  isLoading: boolean;
  
  // Actions
  setCart: (cart: Cart | null) => void;
  setItems: (items: CartItem[]) => void;
  setLoading: (loading: boolean) => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  
  // Computed values
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemByProductId: (productId: number) => CartItem | undefined;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: null,
      items: [],
      isLoading: false,

      setCart: (cart) => set({ cart }),
      
      setItems: (items) => set({ items }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.productId === product.id);
        
        if (existingItem) {
          // Update quantity of existing item
          const updatedItems = items.map(item =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          set({ items: updatedItems });
        } else {
          // Add new item
          const newItem: CartItem = {
            id: Date.now(), // Temporary ID
            cartId: get().cart?.id || 'temp',
            productId: product.id,
            quantity,
            createdAt: new Date(),
            updatedAt: new Date(),
            product,
          };
          set({ items: [...items, newItem] });
        }
      },
      
      removeItem: (itemId) => {
        const { items } = get();
        const updatedItems = items.filter(item => item.id !== itemId);
        set({ items: updatedItems });
      },
      
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        
        const { items } = get();
        const updatedItems = items.map(item =>
          item.id === itemId
            ? { ...item, quantity, updatedAt: new Date() }
            : item
        );
        set({ items: updatedItems });
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => {
          const price = parseFloat(item.product.price) || 0;
          return total + (price * item.quantity);
        }, 0);
      },
      
      getItemByProductId: (productId) => {
        const { items } = get();
        return items.find(item => item.productId === productId);
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        cart: state.cart,
        items: state.items,
      }),
    }
  )
);
