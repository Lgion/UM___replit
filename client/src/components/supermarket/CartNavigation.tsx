import { useEffect } from "react";
import { useSupermarket } from "@/lib/stores/useSupermarket";

export function CartNavigation() {
  const { cartPosition, setCartPosition, selectedGondola } = useSupermarket();
  
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (selectedGondola) return;
      
      e.preventDefault();
      const delta = e.deltaY * 0.01;
      const newPosition = Math.max(-15, Math.min(15, cartPosition - delta));
      setCartPosition(newPosition);
      console.log(`Cart position: ${newPosition.toFixed(2)}`);
    };
    
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [cartPosition, setCartPosition, selectedGondola]);
  
  return null;
}
