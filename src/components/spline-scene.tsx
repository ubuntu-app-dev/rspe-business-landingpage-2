"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Box } from "lucide-react";
import { SPLINE_SCENE_URL } from "@/lib/spline";

/**
 * Spline 3D viewer.
 *
 * `@splinetool/react-spline` is loaded client-side only (`ssr: false`
 * via next/dynamic — Next.js only allows that option inside a Client
 * Component). If the Spline CDN or the scene fails to load, a graceful
 * fallback panel is shown instead of a blank area. The scene URL lives
 * in `src/lib/spline.ts` — swap it there for RSPE's own scene.
 */
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => <SplineFallback label="Loading 3D scene…" />,
});

function SplineFallback({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-cyan-400/20 bg-[#0a0f1e] p-6 text-center">
      <Box className="h-10 w-10 text-cyan-400" aria-hidden="true" />
      <p className="font-mono text-xs tracking-[0.2em] text-cyan-300/80 uppercase">
        {label}
      </p>
      <p className="max-w-xs text-sm text-slate-400">
        Interactive 3D — drag to orbit once it loads. If it stays here, the
        Spline scene could not be reached; the rest of the page is unaffected.
      </p>
    </div>
  );
}

export function SplineScene({
  label = "RSPE interactive 3D scene",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const [timedOut, setTimedOut] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Safety net: if the remote scene never resolves, show the fallback
  // instead of an endless loader. (`@splinetool/react-spline` exposes
  // onLoad but no onError, so the timeout is the failure path.)
  useEffect(() => {
    if (loaded) return;
    const id = window.setTimeout(() => setTimedOut(true), 15000);
    return () => window.clearTimeout(id);
  }, [loaded]);

  if (timedOut) {
    return (
      <div className={className}>
        <SplineFallback label="3D scene unavailable" />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} role="img" aria-label={label}>
      <Spline
        scene={SPLINE_SCENE_URL}
        onLoad={() => {
          setLoaded(true);
          setTimedOut(false);
        }}
      />
      <p className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-cyan-200/90 uppercase backdrop-blur">
        Live 3D · Drag to orbit
      </p>
      <span className="sr-only">
        Placeholder Spline scene. Replace the scene URL in src/lib/spline.ts
        with RSPE&apos;s own published Spline scene.
      </span>
    </div>
  );
}

export function SplineLoading() {
  return <SplineFallback label="Loading 3D scene…" />;
}
