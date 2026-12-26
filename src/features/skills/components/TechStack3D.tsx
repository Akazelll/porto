"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const LAYERS = [
  { label: "Frontend", color: "#00e5ff", z: 0 },
  { label: "Backend",  color: "#33ecff", z: 1 },
  { label: "Database", color: "#8a94a6", z: 2 },
  { label: "Tools",    color: "#f5f7fa", z: 3 },
];

const W = 3.2;
const H = 0.55;
const D = 0.04;
const EXPLODE_Z = 0.9;

function LayerMesh({
  index,
  progress,
  active,
}: {
  index: number;
  progress: number;
  active: number | null;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgesRef = useRef<THREE.LineSegments>(null);
  const edgesMat = useRef<THREE.LineBasicMaterial>(null);
  const fillMat = useRef<THREE.MeshBasicMaterial>(null);

  const targetZ = (index - 1.5) * EXPLODE_Z * progress;
  const dimmed = active !== null && active !== index;

  useFrame(() => {
    if (!meshRef.current || !edgesRef.current) return;
    meshRef.current.position.z += (targetZ - meshRef.current.position.z) * 0.06;
    edgesRef.current.position.z = meshRef.current.position.z;
    if (edgesMat.current) {
      const target = dimmed ? 0.12 : active === index ? 1 : 0.7;
      edgesMat.current.opacity += (target - edgesMat.current.opacity) * 0.12;
    }
    if (fillMat.current) {
      const target = active === index ? 0.09 : 0.04;
      fillMat.current.opacity += (target - fillMat.current.opacity) * 0.12;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} position={[0, (index - 1.5) * 0.08, 0]}>
        <boxGeometry args={[W, H, D]} />
        <meshBasicMaterial
          ref={fillMat}
          color="#f5f7fa"
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments ref={edgesRef} position={[0, (index - 1.5) * 0.08, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(W, H, D)]} />
        <lineBasicMaterial
          ref={edgesMat}
          color={LAYERS[index].color}
          transparent
          opacity={0.7}
        />
      </lineSegments>
    </group>
  );
}

function Scene({
  progress,
  active,
  rot,
  dragging,
}: {
  progress: number;
  active: number | null;
  rot: React.RefObject<number>;
  dragging: React.RefObject<{ x: number } | null>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x += ((-0.3) - groupRef.current.rotation.x) * 0.03;
    if (!dragging.current) rot.current += delta * 0.08; // idle auto-spin
    groupRef.current.rotation.y += (rot.current - groupRef.current.rotation.y) * 0.2;
  });

  return (
    <group ref={groupRef}>
      {LAYERS.map((_, i) => (
        <LayerMesh key={i} index={i} progress={progress} active={active} />
      ))}
    </group>
  );
}

export default function TechStack3D({
  progress,
  activeLayer = null,
}: {
  progress: number;
  activeLayer?: number | null;
}) {
  const rot = useRef(0);
  const dragging = useRef<{ x: number } | null>(null);

  // WCAG 2.2.2: arrows drive the same rot ref as pointer drag
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault(); // stop page scroll while model has focus
    rot.current += (e.key === "ArrowRight" ? 1 : -1) * 0.16;
  };

  return (
    <div
      tabIndex={0}
      aria-label="Tech stack model. Rotate with left and right arrow keys."
      className="h-full w-full cursor-grab touch-pan-y rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary/50 active:cursor-grabbing"
      onKeyDown={onKeyDown}
      onPointerDown={(e) => (dragging.current = { x: e.clientX })}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        rot.current += (e.clientX - dragging.current.x) * 0.01;
        dragging.current.x = e.clientX;
      }}
      onPointerUp={() => (dragging.current = null)}
      onPointerLeave={() => (dragging.current = null)}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 40 }}
        style={{ background: "transparent" }}
        aria-hidden
      >
        <Scene progress={progress} active={activeLayer} rot={rot} dragging={dragging} />
      </Canvas>
    </div>
  );
}
