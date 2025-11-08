import { Floor, Walls, Lights } from "./Scene";
import { Gondola } from "./Gondola";
import { Advertisement } from "./Advertisement";
import { CameraController } from "./Camera";
import { CartNavigation } from "./CartNavigation";
import { useMemo } from "react";

export function Supermarket() {
  const gondolas = useMemo(() => [
    { category: "Meat", position: [-2.5, 1, -12] as [number, number, number], color: "#e74c3c" },
    { category: "Beverages", position: [-2.5, 1, -6] as [number, number, number], color: "#3498db" },
    { category: "Bakery", position: [-2.5, 1, 0] as [number, number, number], color: "#f39c12" },
    { category: "Kitchen", position: [-2.5, 1, 6] as [number, number, number], color: "#2ecc71" },
    { category: "Sweets", position: [-2.5, 1, 12] as [number, number, number], color: "#e91e63" }
  ], []);
  
  const advertisements = useMemo(() => [
    {
      position: [2.5, 1.5, -12] as [number, number, number],
      title: "FRESH MEAT",
      subtitle: "Premium Quality Daily",
      color: "#c0392b"
    },
    {
      position: [2.5, 1.5, -6] as [number, number, number],
      title: "DRINKS",
      subtitle: "Cool & Refreshing",
      color: "#2980b9"
    },
    {
      position: [2.5, 1.5, 0] as [number, number, number],
      title: "BAKERY",
      subtitle: "Baked Fresh Today",
      color: "#d68910"
    },
    {
      position: [2.5, 1.5, 6] as [number, number, number],
      title: "KITCHEN",
      subtitle: "Cooking Essentials",
      color: "#27ae60"
    },
    {
      position: [2.5, 1.5, 12] as [number, number, number],
      title: "SWEETS",
      subtitle: "Delicious Treats",
      color: "#c2185b"
    }
  ], []);
  
  return (
    <>
      <Lights />
      <Floor />
      <Walls />
      
      {gondolas.map((gondola, index) => (
        <Gondola
          key={gondola.category}
          index={index}
          position={gondola.position}
          category={gondola.category}
          color={gondola.color}
        />
      ))}
      
      {advertisements.map((ad, index) => (
        <Advertisement
          key={index}
          position={ad.position}
          title={ad.title}
          subtitle={ad.subtitle}
          color={ad.color}
        />
      ))}
      
      <CameraController />
      <CartNavigation />
    </>
  );
}
