import React, { useEffect, useRef } from 'react';

export interface FadingVideoProps {
  src: string;
  fallbackSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}

const FADE_MS = 500;
const FADE_OUT_LEAD = 0.55;

export function FadingVideo({ src, fallbackSrc, className = '', style }: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadingOutRef = useRef<boolean>(false);
  const [activeSrc, setActiveSrc] = React.useState<string>(src);

  // Sync if prop changes
  React.useEffect(() => {
    setActiveSrc(src);
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure DOM level muted properties for browser autoplay compatibility
    video.muted = true;
    video.defaultMuted = true;

    // Helper: rAF-driven crossfade without CSS transitions
    const fadeTo = (target: number, duration = FADE_MS) => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }

      const rawOpacity = video.style.opacity;
      const startOpacity = rawOpacity === '' ? 0 : parseFloat(rawOpacity);
      const safeStart = Number.isNaN(startOpacity) ? 0 : startOpacity;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentVal = safeStart + (target - safeStart) * progress;
        video.style.opacity = currentVal.toString();

        if (progress < 1) {
          rafIdRef.current = requestAnimationFrame(step);
        } else {
          rafIdRef.current = null;
        }
      };

      rafIdRef.current = requestAnimationFrame(step);
    };

    let hasFadedIn = false;
    const handleLoadedData = () => {
      if (hasFadedIn) return;
      hasFadedIn = true;
      video.style.opacity = '0';
      fadingOutRef.current = false;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
      }
      fadeTo(1, FADE_MS);
    };

    const handleTimeUpdate = () => {
      const duration = video.duration;
      const currentTime = video.currentTime;
      if (
        !fadingOutRef.current &&
        Number.isFinite(duration) &&
        duration > 0 &&
        duration - currentTime <= FADE_OUT_LEAD &&
        duration - currentTime > 0
      ) {
        fadingOutRef.current = true;
        fadeTo(0, FADE_MS);
      }
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);

      timeoutIdRef.current = setTimeout(() => {
        if (!video) return;
        video.currentTime = 0;
        video.muted = true;
        video.play().catch(() => {});
        fadingOutRef.current = false;
        fadeTo(1, FADE_MS);
      }, 100);
    };

    const handleError = () => {
      // If primary src fails (e.g. 410 Gone / unreachable server), switch to fallbackSrc
      if (fallbackSrc && activeSrc !== fallbackSrc) {
        setActiveSrc(fallbackSrc);
      }
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('canplay', handleLoadedData);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', handleError);

    // If video is already ready (e.g. from cache or instant load)
    if (video.readyState >= 2) {
      handleLoadedData();
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('canplay', handleLoadedData);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleError);
    };
  }, [activeSrc, fallbackSrc]);

  return (
    <video
      ref={videoRef}
      src={activeSrc}
      autoPlay
      muted
      playsInline
      preload="auto"
      // loop attribute is OFF (manual looping via ended)
      className={className}
      style={{
        opacity: 0,
        ...style,
      }}
    />
  );
}

// Window export compatibility
if (typeof window !== 'undefined') {
  (window as unknown as { FadingVideo: typeof FadingVideo }).FadingVideo = FadingVideo;
}
