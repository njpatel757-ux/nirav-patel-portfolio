import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

export const FloatingCube = ({ color = "#6366f1", position = [0, 0, 0] }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      </mesh>
    </Float>
  );
};

export const FloatingSphere = ({ color = "#ec4899", position = [0, 0, 0] }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
      </mesh>
    </Float>
  );
};

export const FloatingTorus = ({ color = "#f59e0b", position = [0, 0, 0] }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.z += 0.005;
  });

  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.6, 0.25, 16, 32]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
};

export const FloatingPill = ({ color = "#10b981", position = [0, 0, 0] }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh ref={meshRef} position={position}>
        <capsuleGeometry args={[0.3, 1, 16, 32]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.4} />
      </mesh>
    </Float>
  );
};
