import { useRef } from "react";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";

export function Floor() {
  const texture = useTexture("/textures/asphalt.png");
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 40);
  
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[8, 40]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}

export function Walls() {
  const texture = useTexture("/textures/wood.jpg");
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  
  return (
    <group>
      <mesh position={[-4, 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[40, 4]} />
        <meshStandardMaterial map={texture} color="#e8e4d9" />
      </mesh>
      
      <mesh position={[4, 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[40, 4]} />
        <meshStandardMaterial map={texture} color="#e8e4d9" />
      </mesh>
      
      <mesh position={[0, 2, -20]} rotation={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial map={texture} color="#e8e4d9" />
      </mesh>
      
      <mesh position={[0, 2, 20]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial map={texture} color="#e8e4d9" />
      </mesh>
    </group>
  );
}

export function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight position={[-5, 8, -5]} intensity={0.3} />
      <pointLight position={[0, 3, 0]} intensity={0.3} />
    </>
  );
}
