"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

interface SceneLifecycleGuardProps {
  /** Changing value triggers a single re-render when frameloop is on "demand". */
  invalidateKey: string | number;
  /** Called if the browser drops the WebGL context so callers can mount SVG fallback. */
  onContextLost?: () => void;
}

/** Handles WebGL context loss fallback and invalidates paused demand-mode canvases on prop updates. */
export function SceneLifecycleGuard({
  invalidateKey,
  onContextLost,
}: SceneLifecycleGuardProps) {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLost?.();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost, false);
    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost, false);
    };
  }, [gl, onContextLost]);

  useEffect(() => {
    invalidate();
  }, [invalidateKey, invalidate]);

  return null;
}
