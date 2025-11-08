import { create } from "zustand";

export interface CartItem {
  id: string;
  name: string;
  brand: string;
  format: string;
  price: number;
  quantity: number;
  category: string;
}

interface ShoppingCartState {
  items: CartItem[];
  isCheckoutOpen: boolean;
  
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string, format: string) => void;
  updateQuantity: (id: string, format: string, quantity: number) => void;
  clearCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useShoppingCart = create<ShoppingCartState>((set, get) => ({
  items: [],
  isCheckoutOpen: false,
  
  addItem: (item) => {
    set((state) => {
      const existingItemIndex = state.items.findIndex(
        (i) => i.id === item.id && i.format === item.format
      );
      
      if (existingItemIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingItemIndex].quantity += 1;
        return { items: newItems };
      } else {
        return { items: [...state.items, { ...item, quantity: 1 }] };
      }
    });
  },
  
  removeItem: (id, format) => {
    set((state) => ({
      items: state.items.filter((item) => !(item.id === id && item.format === format))
    }));
  },
  
  updateQuantity: (id, format, quantity) => {
    set((state) => {
      if (quantity <= 0) {
        return {
          items: state.items.filter((item) => !(item.id === id && item.format === format))
        };
      }
      
      const newItems = state.items.map((item) =>
        item.id === id && item.format === format
          ? { ...item, quantity }
          : item
      );
      return { items: newItems };
    });
  },
  
  clearCart: () => set({ items: [] }),
  
  openCheckout: () => set({ isCheckoutOpen: true }),
  closeCheckout: () => set({ isCheckoutOpen: false }),
  
  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
  
  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}));
