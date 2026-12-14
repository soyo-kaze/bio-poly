"use client";

import dynamic from "next/dynamic";
import {
  CompostLifecycleLoadingShell,
  HeroBioBagLoadingShell,
} from "./ThreeStaticFallbacks";

export const DynamicHeroBioBag = dynamic(
  () => import("./HeroBioBagCanvas").then((mod) => mod.HeroBioBagCanvas),
  {
    ssr: false,
    loading: () => <HeroBioBagLoadingShell />,
  }
);

export const DynamicCompostLifecycle = dynamic(
  () =>
    import("./CompostLifecycleCanvas").then(
      (mod) => mod.CompostLifecycleCanvas
    ),
  {
    ssr: false,
    loading: () => <CompostLifecycleLoadingShell />,
  }
);
