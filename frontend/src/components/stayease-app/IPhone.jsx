"use client";

import { useEffect, useRef, useState } from "react";

const SCREEN_W = 393;
const SCREEN_H = 852;

/**
 * iPhone (15 Pro proportions) device frame. Renders children on a 393×852 logical screen and
 * scales it to whatever width the frame is given, so the UI stays pixel-consistent at any size.
 */
export default function IPhone({ children, className = "", shadow = true, captureScroll = true }) {
  const screenRef = useRef(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / SCREEN_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`iphone relative select-none ${className}`} style={{ containerType: "inline-size" }}>
      {/* side buttons */}
      <span aria-hidden="true" className="iphone-btn left-[-0.9cqw] top-[17%] h-[3.2%]" />
      <span aria-hidden="true" className="iphone-btn left-[-0.9cqw] top-[23.5%] h-[6.4%]" />
      <span aria-hidden="true" className="iphone-btn left-[-0.9cqw] top-[31.5%] h-[6.4%]" />
      <span aria-hidden="true" className="iphone-btn right-[-0.9cqw] top-[26%] h-[10%]" />

      <div className={`iphone-body ${shadow ? "iphone-shadow" : ""}`}>
        <div className="iphone-bezel">
          <div ref={screenRef} className="iphone-screen" style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }} data-lenis-prevent={captureScroll ? "" : undefined}>
            <div
              className="absolute left-0 top-0 origin-top-left"
              style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
            >
              {children}
            </div>
            {/* Dynamic Island */}
            <div aria-hidden="true" className="iphone-island">
              <span className="iphone-lens" />
            </div>
            {/* glass sheen */}
            <div aria-hidden="true" className="iphone-glass" />
          </div>
        </div>
      </div>
    </div>
  );
}
