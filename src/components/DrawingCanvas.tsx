"use client";

import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/speech";
import { GameShell, type GameProps } from "./GameShell";

const COLORS = [
  { name: "Red", hex: "#ef4444" },
  { name: "Orange", hex: "#f97316" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Green", hex: "#22c55e" },
  { name: "Blue", hex: "#3b82f6" },
  { name: "Purple", hex: "#a855f7" },
  { name: "Pink", hex: "#ec4899" },
  { name: "Brown", hex: "#92400e" },
  { name: "Black", hex: "#1f2937" },
  { name: "White", hex: "#ffffff" },
];

const BRUSHES = [
  { name: "Small", size: 6 },
  { name: "Medium", size: 14 },
  { name: "Big", size: 26 },
];

export default function DrawingCanvas({ onExit, onRound }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const rewardedRef = useRef(false);
  const strokesRef = useRef(0);
  const [color, setColor] = useState(COLORS[0]);
  const [brush, setBrush] = useState(BRUSHES[1]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width));
    canvas.height = 420;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
    speak("Let's draw! Pick a color and paint with your finger!");
  }, []);

  const pos = (e: React.PointerEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const start = (e: React.PointerEvent) => {
    e.preventDefault();
    drawingRef.current = true;
    lastRef.current = pos(e);
    dot(lastRef.current);
  };

  const dot = (p: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = color.hex;
    ctx.beginPath();
    ctx.arc(p.x, p.y, brush.size / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const move = (e: React.PointerEvent) => {
    if (!drawingRef.current || !lastRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.strokeStyle = color.hex;
    ctx.lineWidth = brush.size;
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastRef.current = p;
  };

  const end = () => {
    if (drawingRef.current) {
      strokesRef.current += 1;
      if (strokesRef.current >= 3 && !rewardedRef.current) {
        rewardedRef.current = true;
        onRound(2);
        speak("What a beautiful picture!");
      }
    }
    drawingRef.current = false;
    lastRef.current = null;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    speak("All clean! Draw something new!");
  };

  return (
    <GameShell title="Drawing Fun" mascot="faye" color="bg-orange-200" onExit={onExit}>
      <div className="text-center">
        <div className="flex flex-wrap justify-center gap-2">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => {
                setColor(c);
                speak(c.name);
              }}
              className={`h-12 w-12 rounded-full border-2 shadow transition active:scale-90 ${
                color.hex === c.hex ? "ring-4 ring-stone-700 scale-110" : "border-white"
              }`}
              style={{ backgroundColor: c.hex }}
              aria-label={`Color ${c.name}`}
            />
          ))}
        </div>

        <div className="mt-3 flex justify-center gap-2">
          {BRUSHES.map((b) => (
            <button
              key={b.name}
              onClick={() => setBrush(b)}
              className={`min-h-11 rounded-full px-4 font-black shadow active:scale-95 ${
                brush.size === b.size ? "bg-stone-800 text-white" : "bg-white text-stone-700"
              }`}
            >
              {b.name === "Small" ? "🖊️" : b.name === "Medium" ? "🖌️" : "🖍️"} {b.name}
            </button>
          ))}
          <button
            onClick={clear}
            className="min-h-11 rounded-full bg-red-400 px-4 font-black text-white shadow active:scale-95"
          >
            🧽 Clear
          </button>
        </div>

        <canvas
          ref={canvasRef}
          className="mt-4 w-full touch-none rounded-3xl border-4 border-amber-300 bg-white shadow-lg"
          style={{ height: 420 }}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
          aria-label="Drawing canvas"
        />
        <p className="mt-3 font-bold text-stone-400">Paint with your finger or mouse 🎨</p>
      </div>
    </GameShell>
  );
}
