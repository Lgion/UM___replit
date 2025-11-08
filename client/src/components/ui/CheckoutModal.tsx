import { useShoppingCart } from "@/lib/stores/useShoppingCart";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { ScrollArea } from "./scroll-area";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

export function CheckoutModal() {
  const {
    items,
    isCheckoutOpen,
    closeCheckout,
    removeItem,
    updateQuantity,
    getTotalPrice,
    clearCart
  } = useShoppingCart();
  
  const handleCheckout = () => {
    if (items.length > 0) {
      alert(`Order placed! Total: $${getTotalPrice().toFixed(2)}\n\nThank you for shopping with us!`);
      clearCart();
      closeCheckout();
    }
  };
  
  return (
    <Dialog open={isCheckoutOpen} onOpenChange={closeCheckout}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            Shopping Cart
          </DialogTitle>
        </DialogHeader>
        
        {items.length === 0 ? (
          <div className="py-12 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">Your cart is empty</p>
            <Button onClick={closeCheckout} className="mt-4">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="max-h-96 pr-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.format}`}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.brand}</p>
                      <p className="text-sm text-gray-500">{item.format}</p>
                      <p className="text-sm font-medium text-blue-600">{item.category}</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.format, item.quantity - 1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.format, item.quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500">${item.price.toFixed(2)} each</p>
                    </div>
                    
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeItem(item.id, item.format)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="border-t border-gray-200 pt-4 space-y-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span className="text-2xl text-blue-600">${getTotalPrice().toFixed(2)}</span>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={clearCart} variant="outline" className="flex-1">
                  Clear Cart
                </Button>
                <Button onClick={handleCheckout} className="flex-1">
                  Checkout
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
