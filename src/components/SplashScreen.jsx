import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Text } from '@react-three/drei';
import gsap from 'gsap';
import './SplashScreen.css';

const AnimatedSphere = () => {
  const sphereRef = useRef();

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#8a2be2"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
};

const SplashScreen = ({ onComplete }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
    );
  }, []);

  const handleEnter = () => {
    if (clicked) return;
    setClicked(true);
    
    // Exit animation
    gsap.to(textRef.current, { opacity: 0, y: -50, duration: 0.8, ease: 'power2.in' });
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.2,
      duration: 1.5,
      ease: 'power3.inOut',
      delay: 0.3,
      onComplete: () => {
        onComplete();
      }
    });
  };

  return (
    <div className="splash-container" ref={containerRef} onClick={handleEnter}>
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#8a2be2" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <AnimatedSphere />
        </Canvas>
      </div>
      <div className="splash-content" ref={textRef}>
        <h1 className="splash-title">Nexus AI</h1>
        <p className="splash-subtitle">Next Generation Intelligence</p>
        <button className="splash-btn glass-panel" onClick={(e) => { e.stopPropagation(); handleEnter(); }}>
          Initialize
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;
