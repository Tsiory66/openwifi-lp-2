"use client";

import { useEffect, useRef } from "react";

const DEMO_SRC = "/wiflux-login-motion.html";

export function WifluxMotionDemo({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        frameRef.current?.contentWindow?.postMessage(
          { type: "wiflux-demo-visibility", visible: visibleRef.current },
          window.location.origin,
        );
      },
      { rootMargin: "100px 0px", threshold: 0 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function pauseWhenHidden() {
    frameRef.current?.contentWindow?.postMessage(
      { type: "wiflux-demo-visibility", visible: visibleRef.current },
      window.location.origin,
    );
  }

  return (
    <div ref={sectionRef} className={className}>
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-black shadow-sm">
        <iframe
          ref={frameRef}
          src={DEMO_SRC}
          title="Démonstration du parcours d’achat WiFi Wiflux"
          loading="lazy"
          onLoad={pauseWhenHidden}
          className="block aspect-video w-full"
        />
      </div>
    </div>
  );
}
