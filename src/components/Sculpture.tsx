"use client";

import { useEffect, useRef } from "react";
import { FiRotateCw } from "react-icons/fi";
import { drawKnot } from "@/lib/knot";

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotation = useRef({ angle: -0.36, tilt: 0.16 });
  const frame = useRef(0);

  function rotate(dx: number, dy: number) {
    const view = rotation.current;
    view.angle += dx;
    view.tilt = Math.max(-0.56, Math.min(0.56, view.tilt + dy));
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (canvas.current) drawKnot(canvas.current, view.angle, view.tilt);
    });
  }

  useEffect(() => {
    rotate(0, 0);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  return (
    <div className="sculpture">
      <div className="sun" />
      <svg className="register" viewBox="0 0 600 540" fill="none" stroke="currentColor" aria-hidden>
        <path d="M32 74h16m-8-8v16M542 74h16m-8-8v16M32 464h16m-8-8v16M542 464h16m-8-8v16" />
        <ellipse cx="299" cy="267" rx="297" ry="108" transform="rotate(-32 299 267)" opacity=".5" />
        <circle cx="57" cy="438" r="5" fill="var(--accent)" stroke="none" />
      </svg>
      <canvas
        ref={canvas}
        width={1500}
        height={1350}
        tabIndex={0}
        aria-label="Trefoil sculpture. Drag or use the arrow keys to rotate."
        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            rotate(event.movementX * 0.009, event.movementY * 0.005);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") rotate(-0.1, 0);
          else if (event.key === "ArrowRight") rotate(0.1, 0);
          else if (event.key === "ArrowUp") rotate(0, -0.05);
          else if (event.key === "ArrowDown") rotate(0, 0.05);
          else return;
          event.preventDefault();
        }}
      />
      <span className="drag-hint label"><FiRotateCw /> Drag to rotate</span>
    </div>
  );
}
