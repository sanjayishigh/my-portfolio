import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme-provider";
import bgDark from "@/assets/dark.png";
import bgLight from "@/assets/light.png";

export function ParallaxBackground() {
  const { theme } = useTheme();
  const src = theme === "dark" ? bgDark : bgLight;
  const overlay =
    theme === "dark" ? "rgba(8,11,20,0.62)" : "rgba(245,243,255,0.5)";

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(false);
    const img = new Image();
    img.src = src;
    img.onload = () => setLoaded(true);
  }, [src]);

  return (
    <>
      {/* SVG filter for liquid-glass distortion — referenced by .liquid */}
      <svg
        aria-hidden
        style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
      >
        <filter
          id="liquid-glass-distort"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.012"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={18}
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
      </svg>

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(135deg,#0b0f19,#151b2e 50%,#1a1530)"
                : "linear-gradient(135deg,#f5f3ff,#eef2ff 50%,#ffffff)",
            filter: "blur(40px)",
          }}
        />
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        />
        <div className="absolute inset-0" style={{ background: overlay }} />
      </div>
    </>
  );
}
