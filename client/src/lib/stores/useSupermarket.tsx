import { create } from "zustand";

export interface SelectedGondola {
  index: number;
  category: string;
  position: [number, number, number];
}

interface SupermarketState {
  selectedGondola: SelectedGondola | null;
  cartPosition: number;
  isRotating: boolean;
  
  selectGondola: (gondola: SelectedGondola) => void;
  deselectGondola: () => void;
  setCartPosition: (position: number) => void;
  setIsRotating: (rotating: boolean) => void;
}

export const useSupermarket = create<SupermarketState>((set) => ({
  selectedGondola: null,
  cartPosition: 0,
  isRotating: false,
  
  selectGondola: (gondola) => set({ selectedGondola: gondola, isRotating: true }),
  deselectGondola: () => set({ selectedGondola: null }),
  setCartPosition: (position) => set({ cartPosition: position }),
  setIsRotating: (rotating) => set({ isRotating: rotating })
}));
