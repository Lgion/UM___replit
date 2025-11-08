import { useMemo } from "react";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface AdProps {
  position: [number, number, number];
  title: string;
  subtitle: string;
  color: string;
}

export function Advertisement({ position, title, subtitle, color }: AdProps) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 2, 0.1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[1.4, 1.9]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      <Text
        position={[0, 0.5, 0.07]}
        fontSize={0.2}
        color="#000000"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.2}
      >
        {title}
      </Text>
      
      <Text
        position={[0, 0, 0.07]}
        fontSize={0.15}
        color="#333333"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.2}
      >
        {subtitle}
      </Text>
    </group>
  );
}
