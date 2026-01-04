
import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import WindTurbine from './components/WindTurbine';
import ControlPanel from './components/ControlPanel';
import WindFlow from './components/WindFlow';
import ScientificFoundations from './components/ScientificFoundations';
import { THEME, SIT_PHYSICS, KOYE_FECHE_WIND_DATA } from './types';

const WindIndicator: React.FC<{ speed: number }> = ({ speed }) => {
  return (
    <group position={[-2, -3, 0]} rotation={[0, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.3, 1, 16]} />
        <meshBasicMaterial color={THEME.PRIMARY_NAVY} transparent opacity={0.4} />
      </mesh>
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1.5, 16]} />
        <meshBasicMaterial color={THEME.PRIMARY_NAVY} transparent opacity={0.2} />
      </mesh>
    </group>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<'simulator' | 'foundations'>('simulator');
  
  // Set initial wind speed to January mean (3.26 m/s)
  const janData = KOYE_FECHE_WIND_DATA[0];
  const [windSpeed, setWindSpeed] = useState<number>(janData.speed);
  const [selectedMonth, setSelectedMonth] = useState<string>(janData.month);
  
  const [bladeGeometry, setBladeGeometry] = useState<THREE.BufferGeometry | null>(null);
  const [bladeRadius, setBladeRadius] = useState<number>(SIT_PHYSICS.DEFAULT_ROTOR_RADIUS);
  const [towerHeight, setTowerHeight] = useState<number>(SIT_PHYSICS.DEFAULT_TOWER_HEIGHT);
  const [bladePitch, setBladePitch] = useState<number>(0);

  const handleBladeLoaded = (geometry: THREE.BufferGeometry) => {
    setBladeGeometry(geometry);
    setBladePitch(0);
  };

  if (view === 'foundations') {
    return <ScientificFoundations onBack={() => setView('simulator')} />;
  }

  // Calculate dynamic camera target to keep turbine centered regardless of height
  const cameraTargetY = (towerHeight / 2) - 4;

  return (
    <div className="w-full h-full min-h-screen relative bg-[#EAE4D2] flex flex-col md:flex-row overflow-hidden">
      <ControlPanel 
        windSpeed={windSpeed} 
        setWindSpeed={setWindSpeed} 
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        onBladeLoaded={handleBladeLoaded}
        bladeRadius={bladeRadius}
        setBladeRadius={setBladeRadius}
        towerHeight={towerHeight}
        setTowerHeight={setTowerHeight}
        bladePitch={bladePitch}
        setBladePitch={setBladePitch}
        hasBlade={!!bladeGeometry}
        onOpenFoundations={() => setView('foundations')}
      />

      <div className="flex-1 h-full relative z-0 min-h-[50vh] md:min-h-0">
        <Canvas shadows dpr={[1, 2]}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <hemisphereLight 
              intensity={0.6} 
              color="#ffffff" 
              groundColor={THEME.SECONDARY_TEAL} 
            />
            <directionalLight 
              position={[20, 40, 20]} 
              intensity={1.5} 
              castShadow 
              shadow-mapSize={[2048, 2048]}
              shadow-camera-left={-20}
              shadow-camera-right={20}
              shadow-camera-top={40}
              shadow-camera-bottom={-20}
            />
            <pointLight position={[-10, 10, -10]} intensity={0.4} />
            
            <PerspectiveCamera makeDefault position={[25, 15, 35]} fov={35} />
            
            <color attach="background" args={[THEME.CANVAS_BG]} />
            
            <WindFlow speed={windSpeed} />
            <WindIndicator speed={windSpeed} />
            
            <ContactShadows 
              position={[0, -4, 0]} 
              opacity={0.15} 
              scale={80} 
              blur={2.5} 
              far={20} 
              color={THEME.PRIMARY_NAVY}
            />
            
            <Float speed={1} rotationIntensity={0.01} floatIntensity={0.02}>
              <WindTurbine 
                windSpeed={windSpeed} 
                bladeGeometry={bladeGeometry} 
                bladeRadius={bladeRadius}
                towerHeight={towerHeight}
                bladePitch={bladePitch}
              />
            </Float>

            <OrbitControls 
              enablePan={true} 
              target={[0, cameraTargetY, 0]}
              maxPolarAngle={Math.PI / 1.8} 
              minDistance={5} 
              maxDistance={120} 
              autoRotate={windSpeed === 0 && !!bladeGeometry}
              autoRotateSpeed={0.3}
              makeDefault
            />
          </Suspense>
        </Canvas>

        {/* HUD Overlays */}
        <div className="absolute bottom-10 left-10 pointer-events-none hidden xl:block opacity-40">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 bg-[#F15A24] rounded-full animate-ping"></div>
            <div className="text-[10px] font-bold text-[#02272F] tracking-[0.4em] uppercase">Atmospheric Data Synchronized</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
