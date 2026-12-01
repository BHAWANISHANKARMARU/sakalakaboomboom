"use client";

import { useEffect, useState } from "react";

const COLORS = ["#2f7cf6", "#21a35b", "#ffb020", "#e5484d", "#a855f7"];

type Piece = { id: number; left: number; delay: number; dur: number; color: string; w: number; rot: number };

/** Bursts confetti every time `fire` changes to a new non-zero value. */
export default function Confetti({ fire }: { fire: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!fire) return;
    setPieces(
      Array.from({ length: 90 }, (_, i) => ({
        id: fire * 1000 + i,
        left: Math.random() * 100,
        delay: Math.random() * 0.35,
        dur: 1.6 + Math.random() * 1.3,
        color: COLORS[i % COLORS.length],
        w: 6 + Math.random() * 7,
        rot: Math.random() * 360,
      })),
    );
    const tm = setTimeout(() => setPieces([]), 3300);
    return () => clearTimeout(tm);
  }, [fire]);

  if (!pieces.length) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.w * 0.45,
            background: p.color,
            rotate: `${p.rot}deg`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}
