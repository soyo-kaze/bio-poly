"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { SceneLifecycleGuard } from "./SceneLifecycleGuard";

interface GranuleSeed {
  startX: number;
  startY: number;
  startZ: number;
  endX: number;
  endY: number;
  endZ: number;
  scale: number;
  rotSpeed: number;
  phase: number;
  color: string;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const GRANULE_COLORS = [
  "#6B5B47",
  "#4D4031",
  "#3E5438",
  "#2F452C",
  "#8A775C",
] as const;

const GRANULE_COUNT = 220;

function CompostMorphRig({ targetProgress }: { targetProgress: number }) {
  const filmRef = useRef<THREE.Mesh | null>(null);
  const filmMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const granulesRef = useRef<THREE.InstancedMesh | null>(null);
  const smoothedProgress = useRef(targetProgress);

  const { filmGeometry, basePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.3, 1.5, 20, 14);
    geo.rotateX(-Math.PI / 2.35);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const base = new Float32Array(pos.array.length);
    base.set(pos.array as Float32Array);
    return { filmGeometry: geo, basePositions: base };
  }, []);

  const granuleGeometry = useMemo(() => new THREE.DodecahedronGeometry(0.052, 0), []);
  const soilBedGeometry = useMemo(() => new THREE.CylinderGeometry(1.7, 1.85, 0.16, 36), []);

  const granuleSeeds = useMemo<GranuleSeed[]>(() => {
    const seeds: GranuleSeed[] = [];
    for (let i = 0; i < GRANULE_COUNT; i++) {
      const r1 = seededRandom(i * 3 + 1);
      const r2 = seededRandom(i * 3 + 2);
      const r3 = seededRandom(i * 3 + 3);
      const angle = r1 * Math.PI * 2;
      const radius = Math.sqrt(r2) * 1.35;

      seeds.push({
        startX: (r1 - 0.5) * 2.0,
        startY: 0.18 + (r3 - 0.5) * 0.2,
        startZ: (r2 - 0.5) * 1.25,
        endX: Math.cos(angle) * radius,
        endY: -0.44 + r3 * 0.18,
        endZ: Math.sin(angle) * radius * 0.78,
        scale: 0.55 + r3 * 0.95,
        rotSpeed: (r1 - 0.5) * 2.2,
        phase: r2 * Math.PI * 2,
        color: GRANULE_COLORS[i % GRANULE_COLORS.length],
      });
    }
    return seeds;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorObj = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const mesh = granulesRef.current;
    if (!mesh) return;
    granuleSeeds.forEach((seed, index) => {
      colorObj.set(seed.color);
      mesh.setColorAt(index, colorObj);
    });
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [granuleSeeds, colorObj]);

  useEffect(() => {
    const granules = granulesRef.current;
    return () => {
      filmGeometry.dispose();
      granuleGeometry.dispose();
      soilBedGeometry.dispose();
      granules?.dispose();
    };
  }, [filmGeometry, granuleGeometry, soilBedGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      targetProgress,
      6,
      dt
    );
    const p = smoothedProgress.current;
    const t = state.clock.elapsedTime;

    // 1. Update cornstarch film sheet breakdown (Day 0 intact -> Day 60 curling/fragmenting -> Day 180 gone)
    const filmMesh = filmRef.current;
    const filmMat = filmMatRef.current;
    if (filmMesh && filmMat) {
      const filmLife = THREE.MathUtils.clamp(1 - p * 1.28, 0, 1);
      filmMesh.visible = filmLife > 0.02;
      filmMat.opacity = 0.94 * filmLife;

      const scaleFactor = 1 - p * 0.38;
      filmMesh.scale.set(scaleFactor, scaleFactor, scaleFactor);
      filmMesh.position.y = 0.28 - p * 0.62 + Math.sin(t * 1.2) * 0.02 * filmLife;
      filmMesh.rotation.y = Math.sin(t * 0.45) * 0.08 * (1 - p * 0.5);

      const pos = filmMesh.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < pos.count; i++) {
        const idx = i * 3;
        const bx = basePositions[idx];
        const by = basePositions[idx + 1];
        const bz = basePositions[idx + 2];

        const curl = Math.sin(bx * 3.1 + p * 4.5 + t * 0.9) * (0.04 + p * 0.28);
        const edgeBreak = Math.cos(bz * 4.2 + bx * 2.5) * p * 0.16;
        arr[idx + 1] = by + curl + edgeBreak;
      }
      pos.needsUpdate = true;
    }

    // 2. Update humus/compost soil granules (Day 0 hidden -> Day 60 emerging -> Day 180 fertile humus mound)
    const granules = granulesRef.current;
    if (granules) {
      const granuleFactor = THREE.MathUtils.smoothstep(p, 0.12, 0.96);
      for (let i = 0; i < GRANULE_COUNT; i++) {
        const seed = granuleSeeds[i];
        const settle = THREE.MathUtils.smoothstep(p, 0.25, 1.0);

        const x = THREE.MathUtils.lerp(seed.startX, seed.endX, settle);
        const y =
          THREE.MathUtils.lerp(seed.startY, seed.endY, settle) +
          Math.sin(t * 1.4 + seed.phase) * 0.012 * (1 - settle * 0.7);
        const z = THREE.MathUtils.lerp(seed.startZ, seed.endZ, settle);

        const s = seed.scale * granuleFactor;
        dummy.position.set(x, y, z);
        dummy.rotation.set(
          seed.phase + t * seed.rotSpeed * 0.25 * (1 - settle),
          seed.phase * 0.7,
          0
        );
        dummy.scale.setScalar(Math.max(0.0001, s));
        dummy.updateMatrix();
        granules.setMatrixAt(i, dummy.matrix);
      }
      granules.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Soil base disc */}
      <mesh
        geometry={soilBedGeometry}
        position={[0, -0.62, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#3A3128"
          roughness={0.94}
          metalness={0.02}
          envMapIntensity={0.5}
        />
      </mesh>

      {/* Morphing Cornstarch Bio-Film Sheet */}
      <mesh ref={filmRef} geometry={filmGeometry} position={[0, 0.28, 0]}>
        <meshStandardMaterial
          ref={filmMatRef}
          color="#EDE6D6"
          roughness={0.55}
          metalness={0.02}
          envMapIntensity={0.85}
          transparent
          opacity={0.94}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Instanced Organic Humus Granules */}
      <instancedMesh
        ref={granulesRef}
        args={[granuleGeometry, undefined, GRANULE_COUNT]}
      >
        <meshStandardMaterial
          roughness={0.9}
          metalness={0.02}
          envMapIntensity={0.65}
        />
      </instancedMesh>
    </group>
  );
}

interface CompostLifecycleSceneProps {
  progress: number;
  inView: boolean;
  onContextLost?: () => void;
}

export function CompostLifecycleScene({
  progress,
  inView,
  onContextLost,
}: CompostLifecycleSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView ? "always" : "demand"}
      camera={{ position: [0, 1.35, 3.25], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      className="h-full w-full"
    >
      <SceneLifecycleGuard
        invalidateKey={progress}
        onContextLost={onContextLost}
      />
      <ambientLight intensity={0.6} color="#FFFDF7" />
      <directionalLight position={[2.5, 4.0, 2.5]} intensity={1.25} color="#FFF8EC" />
      <directionalLight position={[-2.5, 2.0, -2.0]} intensity={0.5} color="#D8E5DA" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#FFF8EC"
          scale={[6, 4, 1]}
          position={[3, 4, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color="#EBE4D6"
          scale={[5, 3, 1]}
          position={[-3, 2, 2]}
          target={[0, 0, 0]}
        />
      </Environment>

      <CompostMorphRig targetProgress={progress} />
    </Canvas>
  );
}
