import { useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { useSupermarket } from "@/lib/stores/useSupermarket";

interface GondolaProps {
  position: [number, number, number];
  category: string;
  index: number;
  color: string;
}

export function Gondola({ position, category, index, color }: GondolaProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { selectGondola, selectedGondola } = useSupermarket();
  
  const isSelected = selectedGondola?.index === index;
  
  const displayColor = isSelected ? "#ffd700" : hovered ? "#ffeb3b" : color;
  
  const shelves = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => (
      <mesh key={i} position={[0, 0.3 + i * 0.6, 0]}>
        <boxGeometry args={[1.8, 0.05, 0.6]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    ));
  }, []);
  
  const products = useMemo(() => {
    const items = [];
    for (let shelf = 0; shelf < 3; shelf++) {
      for (let i = 0; i < 4; i++) {
        items.push(
          <mesh
            key={`${shelf}-${i}`}
            position={[-0.6 + i * 0.4, 0.45 + shelf * 0.6, 0]}
          >
            <boxGeometry args={[0.15, 0.25, 0.15]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      }
    }
    return items;
  }, [color]);
  
  const handleClick = () => {
    console.log(`Gondola clicked: ${category}`);
    selectGondola({ index, category, position });
  };
  
  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2, 2, 0.8]} />
        <meshStandardMaterial color={displayColor} />
      </mesh>
      
      {shelves}
      {products}
      
      <Text
        position={[0, 2.2, 0]}
        fontSize={0.3}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        {category.toUpperCase()}
      </Text>
    </group>
  );
}
