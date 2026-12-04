
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

function ChamberCore() {
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion) return;

    const time = clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.12;
      coreRef.current.rotation.x = Math.sin(time * 0.2) * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.08;
    }
  });

  return (
    <group>
      {/* Central processing core */}
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.2}
      >
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[1.05, 2]} />
            <meshPhysicalMaterial
              color="#102d50"
              metalness={0.72}
              roughness={0.2}
              transmission={0.18}
              thickness={0.8}
              clearcoat={1}
              clearcoatRoughness={0.15}
              emissive="#07558a"
              emissiveIntensity={0.35}
            />
          </mesh>

          <mesh scale={0.72}>
            <icosahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              color="#31c8ff"
              emissive="#0788d8"
              emissiveIntensity={1.5}
              metalness={0.45}
              roughness={0.25}
              wireframe
            />
          </mesh>
        </group>
      </Float>

      {/* Outer rotating processing ring */}
      <mesh ref={ringRef} rotation={[1.1, 0.25, 0]}>
        <torusGeometry args={[1.8, 0.018, 12, 160]} />
        <meshStandardMaterial
          color="#45cfff"
          emissive="#159be8"
          emissiveIntensity={1.8}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Secondary ring */}
      <mesh rotation={[0.4, 0.9, 0.5]}>
        <torusGeometry args={[2.2, 0.009, 8, 160]} />
        <meshStandardMaterial
          color="#786cff"
          emissive="#5545e8"
          emissiveIntensity={1.1}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Small orbiting markers */}
      {[
        [2.45, 0.7, 0.1],
        [-2.2, -0.85, 0.4],
        [0.5, 2.1, -0.5],
        [-0.7, -1.9, 0.2],
      ].map((position, index) => (
        <mesh key={index} position={position as [number, number, number]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#6ceaff" : "#a49aff"}
            emissive={index % 2 === 0 ? "#27bfff" : "#6655ff"}
            emissiveIntensity={2}
          />
        </mesh>
      ))}
    </group>
  );
}

function ChamberEnvironment() {
  return (
    <>
      <color attach="background" args={["#050a14"]} />
      <fog attach="fog" args={["#050a14", 9, 19]} />

      <ambientLight intensity={0.65} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={2}
        color="#b9e8ff"
      />

      <pointLight
        position={[-4, 1, 2]}
        intensity={35}
        color="#087bff"
        distance={10}
      />

      <pointLight
        position={[3, -2, -3]}
        intensity={25}
        color="#694dff"
        distance={9}
      />

      <gridHelper
        args={[24, 48, "#16476a", "#10253b"]}
        position={[0, -2.6, 0]}
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.62, 0]}
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#07111e"
          metalness={0.55}
          roughness={0.8}
        />
      </mesh>
    </>
  );
}

function SceneContents() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8.5]} fov={42} />
      <ChamberEnvironment />
      <ChamberCore />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="scene3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 8.5], fov: 42 }}
      >
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  );
}
