import { ShoppingCart, X } from "lucide-react";
import { useShoppingCart } from "@/lib/stores/useShoppingCart";
import { useSupermarket } from "@/lib/stores/useSupermarket";
import { Button } from "./button";

export function Header() {
  const { getTotalItems, openCheckout } = useShoppingCart();
  const { deselectGondola, selectedGondola } = useSupermarket();
  const totalItems = getTotalItems();
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-900">3D Supermarket</h1>
          {selectedGondola && (
            <Button
              onClick={deselectGondola}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Close Product View
            </Button>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Use mouse wheel to navigate
          </div>
          
          <Button
            onClick={openCheckout}
            className="relative flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
