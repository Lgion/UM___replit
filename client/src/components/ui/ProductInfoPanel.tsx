import { useState, useEffect } from "react";
import { useSupermarket } from "@/lib/stores/useSupermarket";
import { useShoppingCart } from "@/lib/stores/useShoppingCart";
import { Button } from "./button";
import { Card } from "./card";
import { ScrollArea } from "./scroll-area";
import { ShoppingCart, Package, Check } from "lucide-react";

interface Product {
  id: string;
  name: string;
  brand: string;
  formats: Array<{ size: string; price: number; inStock: boolean }>;
  description: string;
}

interface Subcategory {
  name: string;
  products: Product[];
}

interface CategoryData {
  category: string;
  subcategories: Subcategory[];
}

export function ProductInfoPanel() {
  const { selectedGondola } = useSupermarket();
  const { addItem } = useShoppingCart();
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<number>(0);
  const [addedToCart, setAddedToCart] = useState(false);
  
  useEffect(() => {
    if (selectedGondola) {
      const categoryName = selectedGondola.category.toLowerCase();
      fetch(`/data/${categoryName}.json`)
        .then(res => res.json())
        .then(data => {
          setCategoryData(data);
          if (data.subcategories.length > 0 && data.subcategories[0].products.length > 0) {
            setSelectedProduct(data.subcategories[0].products[0]);
            setSelectedFormat(0);
          }
        })
        .catch(err => console.error('Failed to load category data:', err));
    } else {
      setCategoryData(null);
      setSelectedProduct(null);
    }
  }, [selectedGondola]);
  
  if (!selectedGondola || !categoryData || !selectedProduct) {
    return null;
  }
  
  const handleAddToCart = () => {
    const format = selectedProduct.formats[selectedFormat];
    if (format.inStock) {
      addItem({
        id: selectedProduct.id,
        name: selectedProduct.name,
        brand: selectedProduct.brand,
        format: format.size,
        price: format.price,
        category: categoryData.category
      });
      
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };
  
  const currentFormat = selectedProduct.formats[selectedFormat];
  
  return (
    <div className="fixed right-4 top-20 bottom-4 w-96 z-40 pointer-events-auto">
      <Card className="h-full bg-white shadow-xl border-2 border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-blue-600">
          <h2 className="text-xl font-bold text-white">{categoryData.category}</h2>
        </div>
        
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {categoryData.subcategories.map((subcategory) => (
              <div key={subcategory.name}>
                <h3 className="font-semibold text-gray-700 mb-2">{subcategory.name}</h3>
                <div className="space-y-2">
                  {subcategory.products.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => {
                        setSelectedProduct(product);
                        setSelectedFormat(0);
                      }}
                      className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                        selectedProduct?.id === product.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-600">{product.brand}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {selectedProduct && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg text-gray-900 mb-2">{selectedProduct.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{selectedProduct.description}</p>
              
              <div className="space-y-2 mb-4">
                <label className="text-sm font-medium text-gray-700">Select Format:</label>
                <div className="grid gap-2">
                  {selectedProduct.formats.map((format, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedFormat(index)}
                      disabled={!format.inStock}
                      className={`p-3 rounded-lg border-2 transition-all text-left ${
                        selectedFormat === index
                          ? 'border-green-500 bg-green-50'
                          : format.inStock
                          ? 'border-gray-200 hover:border-gray-300 bg-white'
                          : 'border-gray-100 bg-gray-100 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-900">{format.size}</span>
                        <span className="font-bold text-gray-900">${format.price.toFixed(2)}</span>
                      </div>
                      {!format.inStock && (
                        <span className="text-xs text-red-600">Out of Stock</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              
              <Button
                onClick={handleAddToCart}
                disabled={!currentFormat.inStock || addedToCart}
                className="w-full"
              >
                {addedToCart ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart - ${currentFormat.price.toFixed(2)}
                  </>
                )}
              </Button>
            </div>
          )}
        </ScrollArea>
      </Card>
    </div>
  );
}
