import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import { FloatingSphere } from './FloatingSphere';

export function Scene3D({ children, className = '' }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas className="rounded-3xl" camera={{ position: [0, 0, 4], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} />
          <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#a855f7" />
          <pointLight position={[3, 3, 3]} intensity={1} color="#ec4899" />
          <pointLight position={[-3, -3, 3]} intensity={1} color="#6366f1" />
          <FloatingSphere />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
