// ═══════════════════════════════════════════════════════════════════════════
// CursorGlow — Mouse-following radial gradient glow
// ═══════════════════════════════════════════════════════════════════════════
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: pos.x - 200,
        top: pos.y - 200,
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(200,165,77,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "left 0.15s ease-out, top 0.15s ease-out",
        filter: "blur(1px)",
      }}
    />
  );
}
