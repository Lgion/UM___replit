import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import "@fontsource/inter";
import { Supermarket } from "./components/supermarket/Supermarket";
import { Header } from "./components/ui/Header";
import { ProductInfoPanel } from "./components/ui/ProductInfoPanel";
import { CheckoutModal } from "./components/ui/CheckoutModal";

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Header />
      <ProductInfoPanel />
      <CheckoutModal />
      
      <Canvas
        shadows
        camera={{
          position: [0, 2, 18],
          fov: 60,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        <color attach="background" args={["#87ceeb"]} />
        
        <Suspense fallback={null}>
          <Supermarket />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
