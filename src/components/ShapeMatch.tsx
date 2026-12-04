"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SHAPES, pickRandom, shuffle, type ShapeItem } from "@/lib/gameContent";
import { playFanfare, playOops, speak } from "@/lib/speech";
import { FinishScreen, GameShell, StarsRow, type GameProps } from "./GameShell";

export function ShapeSvg({ item, size = 90 }: { item: ShapeItem; size?: number }) {
  const fill = item.hex;
  switch (item.kind) {
    case "circle":
      return (
        <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill={fill} /></svg>
      );
    case "square":
      return (
        <svg width={size} height={size} viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="10" fill={fill} /></svg>
      );
    case "triangle":
      return (
        <svg width={size} height={size} viewBox="0 0 100 100"><path d="M50 8 L94 88 L6 88 Z" fill={fill} strokeLinejoin="round" /></svg>
      );
    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M50 4 L63 36 L97 38 L70 59 L79 93 L50 73 L21 93 L30 59 L3 38 L37 36 Z" fill={fill} strokeLinejoin="round" />
        </svg>
      );
    case "heart":
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <path d="M50 86 C20 62 8 44 8 30 C8 16 19 8 31 8 C40 8 47 13 50 20 C53 13 60 8 69 8 C81 8 92 16 92 30 C92 44 80 62 50 86 Z" fill={fill} />
        </svg>
      );
    case "diamond":
      return (
        <svg width={size} height={size} viewBox="0 0 100 100"><path d="M50 4 L92 50 L50 96 L8 50 Z" fill={fill} /></svg>
      );
  }
}

function makeOptions(t: ShapeItem, m: "shape" | "color"): ShapeItem[] {
  const pool = SHAPES.filter((s) => s !== t);
  const distractors =
    m === "shape"
      ? shuffle(pool.filter((s) => s.kind !== t.kind)).slice(0, 2)
      : shuffle(pool.filter((s) => s.hex !== t.hex)).slice(0, 2);
  return shuffle([t, ...distractors]);
}

export default function ShapeMatch({ onExit, onRound, targetRounds }: GameProps) {
  const [target, setTarget] = useState<ShapeItem>(() => pickRandom(SHAPES));
  const [options, setOptions] = useState<ShapeItem[]>(() => makeOptions(target, "shape"));
  const [mode, setMode] = useState<"shape" | "color">("shape");
  const [rounds, setRounds] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const mistakesRef = useRef(0);

  const describe = useCallback((t: ShapeItem, m: "shape" | "color") => {
    if (m === "shape") return `Tap the ${t.name}!`;
    return `Tap the ${t.colorName} one!`;
  }, []);

  const setup = useCallback((t: ShapeItem, m: "shape" | "color") => {
    setOptions(makeOptions(t, m));
    mistakesRef.current = 0;
    setCelebrating(false);
    setWrongIdx(null);
  }, []);

  useEffect(() => {
    speak(describe(target, "shape"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = useCallback(() => {
    const t = pickRandom(SHAPES, target);
    const m = Math.random() < 0.5 ? "shape" : "color";
    setTarget(t);
    setMode(m);
    setup(t, m);
    speak(describe(t, m));
  }, [describe, setup, target]);

  const choose = (opt: ShapeItem, idx: number) => {
    if (celebrating) return;
    const correct = mode === "shape" ? opt.kind === target.kind : opt.hex === target.hex;
    if (correct) {
      setCelebrating(true);
      playFanfare();
      speak(`Yes! ${target.colorName} ${target.name}!`);
      const stars = mistakesRef.current === 0 ? 3 : mistakesRef.current === 1 ? 2 : 1;
      setTimeout(() => {
        onRound(stars);
        const r = rounds + 1;
        setRounds(r);
        if (!(targetRounds && r >= targetRounds)) next();
      }, 2000);
    } else {
      mistakesRef.current += 1;
      playOops();
      setWrongIdx(idx);
      speak(describe(target, mode));
      setTimeout(() => setWrongIdx(null), 500);
    }
  };

  if (targetRounds && rounds >= targetRounds) {
    return (
      <GameShell title="Shapes & Colors" mascot="olive" color="bg-violet-200" onExit={onExit}>
        <FinishScreen stars={3} message="Brilliant! You finished this stop!" onDone={onExit} />
      </GameShell>
    );
  }

  return (
    <GameShell title="Shapes & Colors" mascot="olive" color="bg-violet-200" onExit={onExit}>
      <div className="text-center">
        <button
          onClick={() => speak(describe(target, mode))}
          className="rounded-full bg-white px-6 py-3 text-2xl font-black text-stone-700 shadow"
        >
          🔊 {describe(target, mode)}
        </button>

        {celebrating ? (
          <div className="mt-8">
            <div className="animate-pop inline-block">
              <ShapeSvg item={target} size={150} />
            </div>
            <div className="mt-4">
              <StarsRow count={3} />
            </div>
            <p className="mt-2 text-3xl font-black text-green-600">
              {target.colorName} {target.name}! 🎉
            </p>
          </div>
        ) : (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => choose(opt, i)}
                className={`rounded-3xl bg-white p-4 shadow-lg transition active:scale-90 ${
                  wrongIdx === i ? "bg-red-100 ring-4 ring-red-300" : ""
                }`}
                aria-label={`${opt.colorName} ${opt.name}`}
              >
                <ShapeSvg item={opt} size={100} />
              </button>
            ))}
          </div>
        )}

        {targetRounds && (
          <p className="mt-6 font-bold text-stone-500">
            Matches: {rounds} / {targetRounds}
          </p>
        )}
      </div>
    </GameShell>
  );
}
