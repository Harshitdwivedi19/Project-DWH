"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface ThreeDModelViewerProps {
  avatarGender: "male" | "female";
  isSpeaking: boolean;
}

export default function ThreeDModelViewer({
  avatarGender,
  isSpeaking,
}: ThreeDModelViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [modelStatus, setModelStatus] = useState<string>("3D Holographic Matrix Active");

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 360;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 2. Orbit Controls (360° Spatial Inspection)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.8;
    controls.enableZoom = true;

    // 3. Dynamic Color System
    const mainColorHex = avatarGender === "male" ? 0x06b6d4 : 0xf59e0b;
    const accentColorHex = avatarGender === "male" ? 0x38bdf8 : 0xfcd34d;

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const spotLight1 = new THREE.SpotLight(mainColorHex, 5);
    spotLight1.position.set(5, 10, 7);
    scene.add(spotLight1);

    const spotLight2 = new THREE.SpotLight(0xffffff, 2);
    spotLight2.position.set(-5, -5, -5);
    scene.add(spotLight2);

    // 5. Procedural 3D Neural Hologram Sphere Group
    const hologramGroup = new THREE.Group();

    // Outer Holographic Neural Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.6, 3);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: mainColorHex,
      wireframe: true,
      emissive: mainColorHex,
      emissiveIntensity: 0.5,
      roughness: 0.15,
      metalness: 0.85,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    hologramGroup.add(sphereMesh);

    // Inner Core Glow Sphere
    const innerGeo = new THREE.IcosahedronGeometry(1.1, 2);
    const innerMat = new THREE.MeshBasicMaterial({
      color: accentColorHex,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    hologramGroup.add(innerMesh);

    // Primary Orbital Ring Node
    const ringGeo1 = new THREE.TorusGeometry(2.1, 0.025, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: mainColorHex, wireframe: true });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringMesh1.rotation.x = Math.PI / 2.5;
    hologramGroup.add(ringMesh1);

    // Secondary Equatorial Ring Node
    const ringGeo2 = new THREE.TorusGeometry(2.4, 0.02, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: accentColorHex, wireframe: true, transparent: true, opacity: 0.5 });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 4;
    hologramGroup.add(ringMesh2);

    // Orbital Neural Dust Particles
    const particleCount = 160;
    const particlesGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 7.5;
    }
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      color: mainColorHex,
      transparent: true,
      opacity: 0.85,
    });
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    hologramGroup.add(particleSystem);

    scene.add(hologramGroup);

    // 6. Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Continuous spatial rotation
      sphereMesh.rotation.y += 0.006;
      innerMesh.rotation.y -= 0.008;
      ringMesh1.rotation.z += 0.008;
      ringMesh2.rotation.x += 0.005;
      particleSystem.rotation.y -= 0.003;

      // Audio waveform pulse feedback during AI speech
      if (isSpeaking) {
        const pulse = 1 + Math.sin(Date.now() * 0.012) * 0.08;
        hologramGroup.scale.set(pulse, pulse, pulse);
        sphereMat.emissiveIntensity = 0.85;
      } else {
        hologramGroup.scale.set(1, 1, 1);
        sphereMat.emissiveIntensity = 0.5;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    setModelStatus(
      avatarGender === "male"
        ? "JARVIS 3D Neural Matrix Active"
        : "FRIDAY 3D Neural Matrix Active"
    );

    // 7. Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [avatarGender, isSpeaking]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* Three.js WebGL Hologram Viewport */}
      <div ref={mountRef} className="w-full h-72 sm:h-88 cursor-grab active:cursor-grabbing" />

      {/* Model Loader Status Bar */}
      <div className="mt-2 text-[11px] font-mono text-cyan-300 bg-black/60 px-3.5 py-1 rounded-full border border-cyan-500/30 shadow-md">
        <span>{modelStatus}</span>
      </div>
    </div>
  );
}
