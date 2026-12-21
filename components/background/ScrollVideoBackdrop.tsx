"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/media/workflow-backdrop-120fps.mp4";
const POSTER_SRC = "/media/workflow-backdrop-poster.jpg";
// Stop a hair short of the end so the final frame stays visible.
const END_PADDING_SECONDS = 0.04;

export function ScrollVideoBackdrop() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let duration = 0;
    let target = 0;
    let displayed = 0;
    let rafId = 0;
    let lastFrame = 0;
    let lastApplied = -1;

    const maxScroll = () =>
      Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const computeTarget = () => {
      if (duration <= 0) return 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll()));
      return progress * Math.max(0, duration - END_PADDING_SECONDS);
    };

    const apply = (time: number) => {
      if (video.readyState < 1 || duration <= 0) return;
      const clamped = Math.min(
        Math.max(time, 0),
        Math.max(0, duration - END_PADDING_SECONDS),
      );
      if (Math.abs(clamped - lastApplied) < 0.004) return;
      lastApplied = clamped;
      video.currentTime = clamped;
    };

    const stop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      lastFrame = 0;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (prefersReducedMotion) {
        displayed = target;
        apply(displayed);
        return;
      }

      const dt = lastFrame
        ? Math.min(0.05, Math.max(0, (now - lastFrame) / 1000))
        : 1 / 60;
      lastFrame = now;

      const diff = target - displayed;
      if (Math.abs(diff) < 0.004) {
        displayed = target;
        apply(displayed);
        lastFrame = 0;
        return;
      }

      // Frame-rate independent exponential smoothing so the scrub feels fluid
      // and reverses cleanly when scrolling back up.
      const ease = 1 - Math.pow(1 - 0.22, dt * 60);
      displayed += diff * ease;
      apply(displayed);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId) return;
      if (prefersReducedMotion) {
        displayed = target;
        apply(displayed);
        return;
      }
      lastFrame = 0;
      rafId = requestAnimationFrame(tick);
    };

    const sync = () => {
      target = computeTarget();
      if (prefersReducedMotion) {
        displayed = target;
        apply(displayed);
        return;
      }
      start();
    };

    const onMetadata = () => {
      const nextDuration = Number.isFinite(video.duration) ? video.duration : 0;
      if (nextDuration <= 0) return;
      duration = nextDuration;
      target = computeTarget();
      if (lastApplied < 0) {
        // First load: jump straight to the position matching the current scroll.
        displayed = target;
        lastApplied = -1;
        apply(target);
      } else {
        start();
      }
    };

    const onReady = () => setReady(true);

    if (video.readyState >= 1) onMetadata();
    if (video.readyState >= 2) setReady(true);

    video.addEventListener("loadedmetadata", onMetadata);
    video.addEventListener("durationchange", onMetadata);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });

    const onMotionChange = () => {
      prefersReducedMotion = motionQuery.matches;
      sync();
    };
    motionQuery.addEventListener("change", onMotionChange);

    sync();

    return () => {
      stop();
      video.removeEventListener("loadedmetadata", onMetadata);
      video.removeEventListener("durationchange", onMetadata);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      <div
        className={`dot-fallback absolute inset-0 transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-50"
        }`}
      />
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
        className={`h-full w-full object-cover object-center transition-opacity duration-700 md:translate-x-[20%] md:scale-[1.34] ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Mobile: even dim so the copy stays readable over the cropped video */}
      <div className="absolute inset-0 bg-background/65 md:hidden" />

      {/* Desktop: darken the left copy column, let the animation breathe on the right */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(4,10,7,0.96)_0%,rgba(4,10,7,0.9)_28%,rgba(4,10,7,0.62)_44%,rgba(4,10,7,0.22)_58%,rgba(4,10,7,0.04)_72%,rgba(4,10,7,0)_100%)] md:block" />

      {/* Soft overall scrim for legibility over dense sections */}
      <div className="absolute inset-0 hidden bg-background/20 md:block" />

      {/* Vertical vignette to blend top nav and footer */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,7,0.72)_0%,rgba(4,10,7,0.16)_20%,rgba(4,10,7,0)_42%,rgba(4,10,7,0.2)_76%,rgba(4,10,7,0.86)_100%)]" />
    </div>
  );
}
