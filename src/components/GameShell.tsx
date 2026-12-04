"use client";

import type { ReactNode } from "react";
import { Mascot } from "./Mascots";

export interface GameProps {
  onExit: () => void;
  /** called each time the child completes one round; stars = stars earned that round */
  onRound: (stars: number) => void;
  /** in path mode: after this many rounds, show the finish screen */
  targetRounds?: number;
}

export function StarsRow({ count, total = 3 }: { count: number; total?: number }) {
  return (
    <div className="flex justify-center gap-1 text-4xl" aria-label={`${count} of ${total} stars`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={i < count ? "animate-pop" : "opacity-25 grayscale"}>
          ⭐
        </span>
      ))}
    </div>
  );
}

export function GameShell({
  title,
  mascot,
  color,
  onExit,
  children,
}: {
  title: string;
  mascot: string;
  color: string;
  onExit: () => void;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-2xl px-3 pb-10">
      <div className={`sticky top-0 z-10 -mx-3 px-3 py-2 ${color} shadow-md`}>
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <button
            onClick={onExit}
            aria-label="Back"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-2xl font-black shadow active:scale-95"
          >
            ←
          </button>
          <div className="shrink-0">
            <Mascot id={mascot} size={44} />
          </div>
          <h1 className="truncate text-xl font-black text-stone-800 sm:text-2xl">{title}</h1>
        </div>
      </div>
      <div className="pt-4">{children}</div>
    </div>
  );
}

export function FinishScreen({
  stars,
  message,
  onDone,
  doneLabel = "🎉 Done!",
}: {
  stars: number;
  message: string;
  onDone: () => void;
  doneLabel?: string;
}) {
  return (
    <div className="animate-pop rounded-3xl bg-white p-6 text-center shadow-xl">
      <div className="text-6xl">🎉</div>
      <div className="mt-3">
        <StarsRow count={Math.min(3, Math.max(1, stars))} />
      </div>
      <p className="mt-3 text-2xl font-black text-stone-700">{message}</p>
      <button
        onClick={onDone}
        className="mt-5 min-h-14 rounded-full bg-green-500 px-8 text-xl font-black text-white shadow-lg active:scale-95"
      >
        {doneLabel}
      </button>
    </div>
  );
}

export function BigButton({
  children,
  onClick,
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`min-h-16 rounded-3xl font-black shadow-lg transition active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}
