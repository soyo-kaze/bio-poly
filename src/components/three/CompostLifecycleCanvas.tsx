"use client";

import { useRef, useState } from "react";
import { CompostLifecycleScene } from "./CompostLifecycleScene";
import {
  COMPOST_MILESTONES as MILESTONES,
  CompostLifecycleStaticFallback,
} from "./ThreeStaticFallbacks";
import {
  WebGLErrorBoundary,
  useElementInView,
  usePageVisibility,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./webglHelpers";

export { CompostLifecycleStaticFallback };

export function CompostLifecycleCanvas() {
  const [day, setDay] = useState<number>(0);
  const [contextLost, setContextLost] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const inView = useElementInView(containerRef, false);
  const pageVisible = usePageVisibility();
  const prefersReducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  const activeMilestone =
    day < 45 ? MILESTONES[0] : day < 140 ? MILESTONES[1] : MILESTONES[2];
  const progress = day / 180;
  const shouldRender3D = webglSupported && !prefersReducedMotion && !contextLost;

  return (
    <div ref={containerRef} className="w-full">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-fiber bg-kraft">
        {shouldRender3D ? (
          <WebGLErrorBoundary fallback={<CompostLifecycleStaticFallback day={day} />}>
            <CompostLifecycleScene
              progress={progress}
              inView={inView && pageVisible}
              onContextLost={() => setContextLost(true)}
            />
          </WebGLErrorBoundary>
        ) : (
          <CompostLifecycleStaticFallback day={day} />
        )}

        <div className="pointer-events-none absolute left-3 top-3 rounded-[4px] border border-fiber bg-starch px-3 py-1.5 text-xs font-semibold text-soil tabular-nums">
          Day {day} of 180
        </div>
      </div>

      {/* Timeline Slider & 3 Milestone Buttons */}
      <div className="mt-4 rounded-[6px] border border-fiber bg-kraft p-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <label
            htmlFor="compost-day-slider"
            className="font-semibold text-soil"
          >
            Composting Timeline
          </label>
          <span className="font-semibold text-moss tabular-nums">
            {activeMilestone.title}
          </span>
        </div>

        <input
          id="compost-day-slider"
          type="range"
          min={0}
          max={180}
          step={1}
          value={day}
          onChange={(e) => setDay(Number(e.target.value))}
          aria-label="Composting timeline in days (0 to 180)"
          className="mt-3 h-2 w-full cursor-pointer accent-moss"
        />

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {MILESTONES.map((milestone) => {
            const isSelected =
              (milestone.day === 0 && day < 45) ||
              (milestone.day === 60 && day >= 45 && day < 140) ||
              (milestone.day === 180 && day >= 140);

            return (
              <button
                key={milestone.day}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setDay(milestone.day)}
                className={`min-h-[44px] cursor-pointer rounded-[4px] border px-3 py-2 text-left text-xs font-semibold tabular-nums transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${
                  isSelected
                    ? "border-moss bg-moss text-starch"
                    : "border-fiber bg-starch text-soil hover:border-husk"
                }`}
              >
                {milestone.title}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-husk">
          {activeMilestone.caption}
        </p>
      </div>
    </div>
  );
}
