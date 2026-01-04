
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from '../types';

interface WindTurbineProps {
  windSpeed: number;
  bladeGeometry: THREE.BufferGeometry | null;
  bladeRadius: number;
  towerHeight: number;
  bladePitch: number;
}

const WindTurbine: React.FC<WindTurbineProps> = ({ windSpeed, bladeGeometry, bladeRadius, towerHeight, bladePitch }) => {
  const rotorRef = useRef<THREE.Group>(null);
  const towerRef = useRef<THREE.Mesh>(null);
  
  // Rotation Logic: Only rotates if blade is loaded
  useFrame((state, delta) => {
    if (rotorRef.current && bladeGeometry) {
      // Rotation speed relative to wind speed
      const rotationIncrement = (windSpeed * 0.5) * delta;
      rotorRef.current.rotation.z -= rotationIncrement;
    }
  });

  // Dynamic Geometry Processing for Loaded STL
  const processedGeometry = useMemo(() => {
    if (!bladeGeometry) return null;
    
    // Clone and prepare geometry
    const geo = bladeGeometry.clone();
    geo.center();
    
    // Correct orientation for wind turbine (standing tall along Y)
    geo.rotateX(Math.PI / 2);
    
    // Compute bounds to find native length
    geo.computeBoundingBox();
    const box = geo.boundingBox!;
    const nativeLength = box.max.y - box.min.y;
    
    // Offset so pivot point is at the bottom of the blade
    geo.translate(0, nativeLength / 2, 0);
    
    // Normalize to the dynamic bladeRadius from slider
    const scaleFactor = bladeRadius / nativeLength;
    geo.scale(scaleFactor, scaleFactor, scaleFactor);
    
    return geo;
  }, [bladeGeometry, bladeRadius]);

  const isGlowing = windSpeed > 5 && !!bladeGeometry;
  const glowIntensity = isGlowing ? (windSpeed - 5) * 0.1 : 0;
  const glowColor = THEME.ACCENT_ORANGE;

  return (
    <group position={[0, -4, 0]}>
      {/* Tower - Scales on Y-axis directly */}
      <mesh 
        ref={towerRef}
        position={[0, towerHeight / 2, 0]} 
        castShadow 
        receiveShadow
      >
        <cylinderGeometry args={[0.25, 0.4, towerHeight, 32]} />
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.2} 
          roughness={0.1} 
        />
      </mesh>

      {/* Nacelle & Hub - Moves up/down to stay attached to tower top */}
      <group position={[0, towerHeight, 0]}>
        {/* Nacelle Body */}
        <mesh position={[0, 0, 0.4]} castShadow receiveShadow>
          <boxGeometry args={[0.7, 0.7, 1.8]} />
          <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.1} />
        </mesh>

        {/* Rotor Group (Hub + Blades) */}
        <group ref={rotorRef} position={[0, 0, 1.3]}>
          {/* Hub Spinner */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <sphereGeometry args={[0.35, 32, 32]} />
            <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.1} />
          </mesh>

          {/* Dynamic Blades */}
          {[0, 1, 2].map((i) => (
            <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
              {processedGeometry ? (
                // Actual STL Geometry scaled to radius
                <group 
                  position={[0, 0.3, 0]} 
                  rotation={[0, bladePitch * (Math.PI / 180), 0]} 
                >
                  <mesh geometry={processedGeometry} castShadow>
                    <meshStandardMaterial 
                      color="#ffffff" 
                      metalness={0.1} 
                      roughness={0.4} 
                      emissive={isGlowing ? glowColor : "#000000"}
                      emissiveIntensity={glowIntensity}
                    />
                  </mesh>
                </group>
              ) : (
                /* Interactive Placeholder - Increased opacity for visibility */
                <mesh position={[0, bladeRadius / 2 + 0.3, 0]}>
                  <boxGeometry args={[0.08, bladeRadius, 0.01]} />
                  <meshBasicMaterial 
                    color="#8AC4C7" 
                    transparent 
                    opacity={0.5} 
                  />
                </mesh>
              )}
            </group>
          ))}
        </group>
      </group>

      {/* Ground Plate */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color={THEME.BEIGE} metalness={0} roughness={1} />
      </mesh>
      <gridHelper args={[100, 80, THEME.SECONDARY_TEAL, THEME.CANVAS_BG]} position={[0, 0, 0]} />
    </group>
  );
};

export default WindTurbine;
