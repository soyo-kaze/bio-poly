"use client";

import { useRef, useState } from "react";
import { HeroBioBagScene } from "./HeroBioBagScene";
import {
  BAG_FINISHES,
  FINISH_ORDER,
  HeroBagStaticFallback,
  type BagFinishKey,
} from "./ThreeStaticFallbacks";
import {
  WebGLErrorBoundary,
  useElementInView,
  usePageVisibility,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./webglHelpers";

export { HeroBagStaticFallback };

export function HeroBioBagCanvas() {
  const [finishKey, setFinishKey] = useState<BagFinishKey>("natural-white");
  const [contextLost, setContextLost] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const inView = useElementInView(containerRef, true);
  const pageVisible = usePageVisibility();
  const prefersReducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  const activeFinish = BAG_FINISHES[finishKey];
  const shouldRender3D = webglSupported && !prefersReducedMotion && !contextLost;

  return (
    <div ref={containerRef} className="w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-fiber bg-kraft">
        {shouldRender3D ? (
          <WebGLErrorBoundary
            fallback={<HeroBagStaticFallback finishKey={finishKey} />}
          >
            <HeroBioBagScene
              finishKey={finishKey}
              inView={inView && pageVisible}
              onContextLost={() => setContextLost(true)}
            />
          </WebGLErrorBoundary>
        ) : (
          <HeroBagStaticFallback finishKey={finishKey} />
        )}

        <div className="pointer-events-none absolute bottom-3 left-3 rounded-[4px] border border-fiber bg-starch px-2.5 py-1 text-xs font-medium text-soil tabular-nums">
          {activeFinish.label} · Cornstarch + PBAT Film
        </div>
      </div>

      {/* Film Finish Switcher */}
      <div
        role="group"
        aria-label="Select carry bag film finish"
        className="mt-3 flex flex-wrap items-center justify-between gap-2"
      >
        <span className="text-xs font-medium text-husk">Film finish</span>
        <div className="flex flex-wrap gap-2">
          {FINISH_ORDER.map((key) => {
            const option = BAG_FINISHES[key];
            const active = key === finishKey;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setFinishKey(key)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[4px] border px-3 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] ${
                  active
                    ? "border-moss bg-moss text-starch"
                    : "border-fiber bg-kraft text-soil hover:border-husk"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded-[3px] border border-fiber"
                  style={{ backgroundColor: option.swatchHex }}
                />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
