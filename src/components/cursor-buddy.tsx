import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// Irregular 6-point asymmetric shard in a 20-unit viewBox
const SHARD_POINTS = "10,1 17,5 19,11 13,18 5,16 2,8";
const SIZE = 30; // px

export function CursorBuddy() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 150, damping: 15, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 150, damping: 15, mass: 0.5 });

  const t = useMotionValue(0);
  const rotate = useTransform(t, (v) => Math.sin(v) * 12);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (!fine || coarse) return;
    setEnabled(true);
    document.body.classList.add("cursor-buddy-active");

    const readTheme = () => setIsDark(document.documentElement.classList.contains("dark"));
    readTheme();
    const mo = new MutationObserver(readTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const tgt = e.target as HTMLElement | null;
      setHovering(!!tgt?.closest("a, button, [data-cursor='hover']"));
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      t.set(((now - start) / 1000) * 1.2);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      mo.disconnect();
      document.body.classList.remove("cursor-buddy-active");
    };
  }, [x, y, t]);

  if (!enabled) return null;

  const fill = isDark ? "rgba(255,255,255,0.15)" : "rgba(30,30,40,0.25)";
  const stroke = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.35)";
  const specBase = isDark ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.85)";
  const specHover = isDark ? "rgba(255,255,255,1)" : "rgba(255,255,255,1)";
  const drop = isDark
    ? "drop-shadow(0 2px 8px rgba(0,0,0,0.4))"
    : "drop-shadow(0 2px 8px rgba(0,0,0,0.2))";

  return (
    <motion.div
      style={{ x: sx, y: sy, rotate, filter: drop }}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      animate={{ scale: hovering ? 1.3 : 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox="0 0 21 20"
        className="-translate-x-1/2 -translate-y-1/2"
      >
        <polygon
          points={SHARD_POINTS}
          fill={fill}
          stroke={stroke}
          strokeWidth="1"
          strokeLinejoin="miter"
        />
        {/* specular highlight along top-left edge */}
        <line
          x1="10.5"
          y1="1.5"
          x2="17"
          y2="5"
          stroke={hovering ? specHover : specBase}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
