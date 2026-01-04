
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WindFlowProps {
  speed: number;
}

const WindFlow: React.FC<WindFlowProps> = ({ speed }) => {
  const count = 400;
  const meshRef = useRef<THREE.Points>(null);

  // Initialize particle positions
  const particles = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;     // X
      pos[i * 3 + 1] = Math.random() * 25 - 5;    // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60; // Z
      vel[i] = 0.5 + Math.random();
    }
    return { pos, vel };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    
    // Global multiplier to ensure motion is clearly visible even at low speeds
    const baseSpeed = Math.max(speed, 0.1); 

    for (let i = 0; i < count; i++) {
      // Move particles along Z axis
      const moveAmount = baseSpeed * particles.vel[i] * delta * 8;
      positions[i * 3 + 2] += moveAmount;

      // Reset particles that move too far forward (past the camera/view)
      if (positions[i * 3 + 2] > 30) {
        positions[i * 3 + 2] = -30;
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.pos}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#0f172a" 
        transparent
        opacity={0.3}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </points>
  );
};

export default WindFlow;
