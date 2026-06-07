import React, { useRef, useState, useEffect, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, PresentationControls, Sparkles, Html } from '@react-three/drei';
import * as THREE from 'three';

const LockIcon = () => {
  return (
    <group scale={0.4}>
      {/* Lock Body */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[2, 1.5, 0.5]} />
        <meshPhysicalMaterial 
          color="#00E5FF" 
          metalness={0.8} 
          roughness={0.2} 
          emissive="#00E5FF" 
          emissiveIntensity={1} 
        />
      </mesh>
      {/* Lock Shackle */}
      <mesh position={[0, 0.75, 0]}>
        <torusGeometry args={[0.7, 0.15, 16, 100, Math.PI]} />
        <meshPhysicalMaterial 
          color="#00E5FF" 
          metalness={0.9} 
          roughness={0.1} 
          emissive="#00E5FF" 
          emissiveIntensity={0.5} 
        />
      </mesh>
      {/* Keyhole */}
      <mesh position={[0, -0.5, 0.26]}>
        <circleGeometry args={[0.2, 32]} />
        <meshBasicMaterial color="#050816" />
      </mesh>
      <mesh position={[0, -0.8, 0.26]}>
        <planeGeometry args={[0.15, 0.4]} />
        <meshBasicMaterial color="#050816" />
      </mesh>
    </group>
  );
};

const Globe = ({ isHovering }) => {
  const globeRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const lockRef = useRef();
  
  useFrame((state, delta) => {
    // Smooth auto-rotation
    const speedMultiplier = isHovering ? 2.5 : 1;
    
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.1 * speedMultiplier;
    }
    
    if (ring1Ref.current && ring2Ref.current && ring3Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.2 * speedMultiplier;
      ring1Ref.current.rotation.y += delta * 0.1 * speedMultiplier;
      
      ring2Ref.current.rotation.y += delta * 0.15 * speedMultiplier;
      ring2Ref.current.rotation.z -= delta * 0.2 * speedMultiplier;

      ring3Ref.current.rotation.x -= delta * 0.1 * speedMultiplier;
      ring3Ref.current.rotation.z += delta * 0.15 * speedMultiplier;
    }

    if (lockRef.current && isHovering) {
      lockRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  // Memoize geometry for performance
  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1.8, 32, 32), []);
  const torusGeo1 = useMemo(() => new THREE.TorusGeometry(2.4, 0.02, 16, 100), []);
  const torusGeo2 = useMemo(() => new THREE.TorusGeometry(2.8, 0.03, 16, 100), []);
  const torusGeo3 = useMemo(() => new THREE.TorusGeometry(3.2, 0.01, 16, 100), []);

  return (
    <group>
      {/* Inner Glowing Core */}
      <mesh>
        <sphereGeometry args={[1.7, 32, 32]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.8} />
      </mesh>
      
      {/* Outer Wireframe Sphere */}
      <mesh ref={globeRef} geometry={sphereGeo}>
        <meshPhysicalMaterial 
          color="#06B6D4"
          wireframe={true}
          transparent
          opacity={0.3}
          emissive="#00E5FF"
          emissiveIntensity={isHovering ? 0.8 : 0.2}
        />
      </mesh>

      {/* Center Lock Icon */}
      <Float speed={2} rotationIntensity={0} floatIntensity={1}>
        <group ref={lockRef}>
          <LockIcon />
        </group>
      </Float>

      {/* Orbit Rings */}
      <mesh ref={ring1Ref} geometry={torusGeo1} rotation={[Math.PI / 3, 0, 0]}>
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.6} />
      </mesh>

      <mesh ref={ring2Ref} geometry={torusGeo2} rotation={[0, Math.PI / 4, 0]}>
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.8} />
      </mesh>
      
      <mesh ref={ring3Ref} geometry={torusGeo3} rotation={[Math.PI / 6, Math.PI / 2, 0]}>
        <meshBasicMaterial color="#CBD5E1" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

const CanvasFallback = () => (
  <Html center>
    <div className="flex items-center justify-center bg-background/50 backdrop-blur-md px-6 py-3 rounded-full border border-border shadow-glow-purple">
      <div className="text-primary animate-pulse font-medium whitespace-nowrap">Loading Vault...</div>
    </div>
  </Html>
);

const ThreeVault = ({ isUnlocked = false, className = "h-96", isHovering = false }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className={`w-full relative ${className}`}>
      {/* Background glow radial */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] rounded-full pointer-events-none transition-all duration-700 ${isHovering ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} />
      
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={isMobile ? 1 : [1, 2]} // Performance optimization
        gl={{ antialias: !isMobile, alpha: true }}
      >
        <Suspense fallback={<CanvasFallback />}>
          <color attach="background" args={['transparent']} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#00E5FF" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#8B5CF6" />
          
          <PresentationControls 
            global 
            rotation={[0, 0, 0]} 
            polar={[-Math.PI / 4, Math.PI / 4]} 
            azimuth={[-Math.PI / 4, Math.PI / 4]}
            config={{ mass: 1, tension: 170, friction: 26 }}
          >
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
              <Globe isHovering={isHovering} />
            </Float>
          </PresentationControls>

          <Sparkles 
            count={isMobile ? 50 : 150} 
            scale={10} 
            size={isHovering ? 4 : 2} 
            speed={isHovering ? 0.8 : 0.4} 
            opacity={0.6} 
            color="#00E5FF" 
          />
          {!isMobile && (
             <Sparkles 
              count={50} 
              scale={12} 
              size={3} 
              speed={0.2} 
              opacity={0.4} 
              color="#8B5CF6" 
            />
          )}

          {!isMobile && (
             <ContactShadows position={[0, -4, 0]} opacity={0.5} scale={20} blur={2.5} far={5} color="#00E5FF" />
          )}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ThreeVault;
