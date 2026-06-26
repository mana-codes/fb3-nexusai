'use client';

import { useEffect, useRef } from 'react';

export default function Loader() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    /* Trigger progress bar fill on next frame */
    const bar = overlay.querySelector<HTMLElement>('.loader-bar-fill');
    if (bar) {
      requestAnimationFrame(() => {
        bar.style.width = '100%';
      });
    }

    /* 450ms: fade out overlay */
    const fadeTimer = setTimeout(() => {
      overlay.style.opacity = '0';
    }, 450);

    /* 550ms: disable pointer events (keep in DOM for SEO) */
    const hideTimer = setTimeout(() => {
      overlay.style.pointerEvents = 'none';
    }, 550);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="loader-overlay"
      aria-hidden="true"
    >
      <div className="loader-content">
        <span className="font-mono text-3xl sm:text-4xl font-bold text-forsythia tracking-tight">
          NexusAI
        </span>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
