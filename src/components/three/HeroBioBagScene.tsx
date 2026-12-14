"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { SceneLifecycleGuard } from "./SceneLifecycleGuard";
import {
  BAG_FINISHES,
  type BagFinishConfig,
  type BagFinishKey,
} from "./ThreeStaticFallbacks";

export { BAG_FINISHES, type BagFinishConfig, type BagFinishKey };

function createWCutBagGeometry(): {
  geometry: THREE.BufferGeometry;
  basePositions: Float32Array;
} {
  const shape = new THREE.Shape();
  // W-cut carry bag silhouette centered horizontally
  shape.moveTo(-0.8, -1.02);
  shape.lineTo(0.8, -1.02);
  shape.lineTo(0.84, 1.02);
  shape.lineTo(0.52, 1.02);
  shape.quadraticCurveTo(0.45, 0.55, 0.3, 0.48);
  shape.quadraticCurveTo(0, 0.42, -0.3, 0.48);
  shape.quadraticCurveTo(-0.45, 0.55, -0.52, 1.02);
  shape.lineTo(-0.84, 1.02);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 4,
    curveSegments: 16,
  });

  geo.center();

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);

    // Subtle uniform pillowing without stretching large ExtrudeGeometry cap triangles
    const verticalEnvelope = Math.max(0, 1 - Math.pow(y / 1.15, 2));
    const horizontalEnvelope = Math.cos(Math.min(1, Math.abs(x) / 0.9) * (Math.PI / 2));
    const bulge = 1 + 0.12 * verticalEnvelope * horizontalEnvelope;
    z *= bulge;

    // Gentle side gusset inward fold near outer edges
    if (Math.abs(x) > 0.68) {
      const edgeFactor = (Math.abs(x) - 0.68) / 0.22;
      z *= 1 - 0.35 * Math.min(1, edgeFactor);
    }

    // Pinch bottom heat-seal edge cleanly
    if (y < -0.92) {
      const seamT = Math.min(1, (-0.92 - y) / 0.16);
      z *= 1 - 0.78 * seamT;
    }

    pos.setZ(i, z);
  }

  geo.computeVertexNormals();
  const basePositions = new Float32Array(pos.array.length);
  basePositions.set(pos.array as Float32Array);

  return { geometry: geo, basePositions };
}

function createFrontStampGeometry(): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(0.94, 0.94, 10, 10);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i) - 0.24;
    const verticalEnvelope = Math.max(0, 1 - Math.pow(y / 1.15, 2));
    const horizontalEnvelope = Math.cos(Math.min(1, Math.abs(x) / 0.9) * (Math.PI / 2));
    const bulge = 1 + 0.12 * verticalEnvelope * horizontalEnvelope;
    const zOffset = 0.205 * bulge + 0.008;
    pos.setXYZ(i, x, y, zOffset);
  }
  geo.computeVertexNormals();
  return geo;
}

function createComplianceStampTexture(inkColor: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    ctx.strokeStyle = inkColor;
    ctx.fillStyle = inkColor;

    // Outer technical print frame
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 72, 416, 336);

    // Header mark
    ctx.font = "600 30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("100% COMPOSTABLE", 256, 134);

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(84, 158);
    ctx.lineTo(428, 158);
    ctx.stroke();

    ctx.font = "500 22px sans-serif";
    ctx.fillText("IS/ISO 17088 : 2021", 256, 200);
    ctx.fillText("CORNSTARCH + PBAT FILM", 256, 236);

    // Subtle deterministic compliance QR stamp block
    const qrX = 202;
    const qrY = 264;
    const cell = 12;
    const grid = [
      [1, 1, 1, 0, 1, 0, 1, 1, 1],
      [1, 0, 1, 1, 0, 1, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1, 1, 1],
      [0, 1, 0, 1, 0, 1, 0, 1, 0],
      [1, 0, 1, 1, 1, 0, 1, 0, 1],
      [0, 1, 0, 0, 1, 1, 0, 1, 0],
      [1, 1, 1, 0, 1, 0, 1, 0, 1],
      [1, 0, 1, 1, 0, 1, 0, 1, 0],
      [1, 1, 1, 0, 1, 1, 1, 0, 1],
    ];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === 1) {
          ctx.fillRect(qrX + c * cell, qrY + r * cell, cell - 1, cell - 1);
        }
      }
    }

    ctx.font = "500 16px sans-serif";
    ctx.fillText("CPCB/PWM/2026/DEMO-0419", 256, 392);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function BagMesh({ finish }: { finish: BagFinishConfig }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const bagMeshRef = useRef<THREE.Mesh | null>(null);
  const { geometry, basePositions } = useMemo(() => createWCutBagGeometry(), []);
  const stampGeometry = useMemo(() => createFrontStampGeometry(), []);
  const stampTexture = useMemo(
    () => createComplianceStampTexture(finish.inkColor),
    [finish.inkColor]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      stampGeometry.dispose();
    };
  }, [geometry, stampGeometry]);

  useEffect(() => {
    return () => {
      stampTexture.dispose();
    };
  }, [stampTexture]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const t = state.clock.elapsedTime;
    const isSmallViewport = state.size.width < 640;

    // Gentle pointer tilt on desktop, ambient sway on mobile
    const targetRotY = isSmallViewport
      ? Math.sin(t * 0.85) * 0.2
      : THREE.MathUtils.clamp(state.pointer.x * 0.34, -0.4, 0.4) +
        Math.sin(t * 0.65) * 0.08;
    const targetRotX = isSmallViewport
      ? Math.cos(t * 0.7) * 0.06
      : THREE.MathUtils.clamp(-state.pointer.y * 0.16, -0.22, 0.22);

    const dt = Math.min(delta, 0.1);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 4.5, dt);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 4.5, dt);
    group.position.y = Math.sin(t * 1.1) * 0.045;

    // Gentle air-ripple vertex animation on upper handles and film edges
    const bagMesh = bagMeshRef.current;
    if (bagMesh) {
      const pos = bagMesh.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < pos.count; i++) {
        const idx = i * 3;
        const bx = basePositions[idx];
        const by = basePositions[idx + 1];
        const bz = basePositions[idx + 2];

        const handleWeight = Math.max(0, (by + 0.6) / 1.7);
        const ripple =
          Math.sin(t * 1.8 + bx * 2.4 + by * 1.6) * 0.016 * handleWeight;
        arr[idx + 2] = bz + ripple;
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={bagMeshRef} geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={finish.filmColor}
          roughness={finish.roughness}
          metalness={0.02}
          transmission={finish.transmission}
          thickness={0.4}
          ior={1.46}
          attenuationDistance={1.4}
          attenuationColor={finish.attenuationColor}
          clearcoat={0.12}
          clearcoatRoughness={0.42}
          sheen={0.22}
          sheenColor="#EBE4D6"
          envMapIntensity={0.85}
        />
      </mesh>

      <mesh geometry={stampGeometry}>
        <meshStandardMaterial
          map={stampTexture}
          transparent
          opacity={0.86}
          roughness={0.62}
          envMapIntensity={0.7}
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-1}
        />
      </mesh>
    </group>
  );
}

interface HeroBioBagSceneProps {
  finishKey: BagFinishKey;
  inView: boolean;
  onContextLost?: () => void;
}

export function HeroBioBagScene({
  finishKey,
  inView,
  onContextLost,
}: HeroBioBagSceneProps) {
  const finish = BAG_FINISHES[finishKey];

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={inView ? "always" : "demand"}
      camera={{ position: [0, 0.05, 4.15], fov: 36 }}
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
        invalidateKey={finishKey}
        onContextLost={onContextLost}
      />
      <ambientLight intensity={0.55} color="#FFFDF7" />
      <directionalLight position={[2.8, 4.2, 3.2]} intensity={1.35} color="#FFF8EC" />
      <directionalLight position={[-3.0, 1.5, -2.0]} intensity={0.55} color="#E6EFE9" />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#FFF8EC"
          scale={[6, 4, 1]}
          position={[3, 3, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#EBE4D6"
          scale={[6, 4, 1]}
          position={[-4, 1, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.75}
          color="#F6F3EC"
          scale={4}
          position={[0, 5, -3]}
          target={[0, 0, 0]}
        />
      </Environment>

      <BagMesh finish={finish} />

      <ContactShadows
        position={[0, -1.22, 0]}
        opacity={0.24}
        scale={4.2}
        blur={2.4}
        far={2.6}
        frames={1}
        resolution={256}
        color="#1B211A"
      />
    </Canvas>
  );
}
