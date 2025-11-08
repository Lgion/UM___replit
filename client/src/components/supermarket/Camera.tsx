import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useSupermarket } from "@/lib/stores/useSupermarket";
import * as THREE from "three";
import { useSpring, config } from "@react-spring/three";

export function CameraController() {
  const { camera } = useThree();
  const { cartPosition, selectedGondola, setIsRotating } = useSupermarket();
  const targetRotation = useRef(0);
  const targetPosition = useRef(new THREE.Vector3(0, 2, 18));
  
  useEffect(() => {
    camera.lookAt(0, 1, 0);
  }, [camera]);
  
  useEffect(() => {
    if (selectedGondola) {
      targetRotation.current = THREE.MathUtils.degToRad(-70);
      targetPosition.current.set(
        selectedGondola.position[0] + 2.5,
        2,
        selectedGondola.position[2]
      );
    } else {
      targetRotation.current = 0;
      targetPosition.current.set(0, 2, cartPosition + 18);
    }
  }, [selectedGondola, cartPosition]);
  
  useFrame((state, delta) => {
    const currentRotation = camera.rotation.y;
    const rotationDiff = targetRotation.current - currentRotation;
    
    if (Math.abs(rotationDiff) > 0.01) {
      camera.rotation.y += rotationDiff * delta * 3;
    } else {
      camera.rotation.y = targetRotation.current;
      if (selectedGondola) {
        setIsRotating(false);
      }
    }
    
    camera.position.lerp(targetPosition.current, delta * 2);
  });
  
  return null;
}
