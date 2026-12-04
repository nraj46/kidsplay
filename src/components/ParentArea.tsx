"use client";

import { useMemo, useState } from "react";
import type { Area, Progress } from "@/lib/progress";

const AREA_LABELS: { area: Area; label: string; emoji: string }[] = [
  { area: "letters", label: "Letters", emoji: "🔤" },
  { area: "numbers", label: "Numbers & Counting", emoji: "🔢" },
  { area: "shapes", label: "Shapes & Colors", emoji: "🔷" },
  { area: "words", label: "First Words", emoji: "🌼" },
  { area: "memory", label: "Memory", emoji: "🃏" },
  { area: "music", label: "Music", emoji: "🎹" },
  { area: "drawing", label: "Drawing", emoji: "🎨" },
];

function makeGate() {
  const a = 3 + Math.floor(Math.random() * 6); // 3..8
  const b = 2 + Math.floor(Math.random() * 5); // 2..6
  return { a, b, answer: a * b };
}

export default function ParentArea({
  progress,
  onReset,
  onBack,
}: {
  progress: Progress;
  onReset: () => void;
  onBack: () => void;
}) {
  const [gate, setGate] = useState(makeGate);
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalPlays = useMemo(
    () => Object.values(progress.areas).reduce((n, a) => n + a.plays, 0),
    [progress]
  );
  const totalRounds = useMemo(
    () => Object.values(progress.areas).reduce((n, a) => n + a.rounds, 0),
    [progress]
  );

  const tryUnlock = () => {
    if (parseInt(input, 10) === gate.answer) {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setInput("");
      setGate(makeGate());
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-3 pb-10">
      <div className="flex items-center gap-3 py-3">
        <button
          onClick={onBack}
          aria-label="Back home"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl font-black shadow active:scale-95"
        >
          ←
        </button>
        <h1 className="text-2xl font-black text-stone-800">👨‍👩‍👧 Parent Dashboard</h1>
      </div>

      {!unlocked ? (
        <div className="rounded-3xl bg-white p-6 text-center shadow-lg">
          <div className="text-5xl">🔒</div>
          <p className="mt-3 text-lg font-bold text-stone-700">
            Grown-ups only! Please solve this to continue:
          </p>
          <p className="mt-2 text-3xl font-black text-stone-800">
            {gate.a} × {gate.b} = ?
          </p>
          <input
            type="number"
            inputMode="numeric"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && tryUnlock()}
            className="mt-4 w-32 rounded-2xl border-4 border-stone-200 px-4 py-3 text-center text-2xl font-black focus:border-sky-400 focus:outline-none"
            aria-label="Multiplication answer"
          />
          {error && <p className="mt-2 font-bold text-red-500">Not quite — try the new question.</p>}
          <div>
            <button
              onClick={tryUnlock}
              className="mt-4 min-h-13 rounded-full bg-sky-500 px-8 py-3 text-lg font-black text-white shadow active:scale-95"
            >
              Unlock
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-3xl bg-white p-4 text-center shadow">
              <div className="text-3xl">⭐</div>
              <div className="text-2xl font-black">{progress.totalStars}</div>
              <div className="text-sm font-bold text-stone-500">Total stars</div>
            </div>
            <div className="rounded-3xl bg-white p-4 text-center shadow">
              <div className="text-3xl">🎮</div>
              <div className="text-2xl font-black">{totalPlays}</div>
              <div className="text-sm font-bold text-stone-500">Activities opened</div>
            </div>
            <div className="rounded-3xl bg-white p-4 text-center shadow">
              <div className="text-3xl">📅</div>
              <div className="text-2xl font-black">{progress.sessions}</div>
              <div className="text-sm font-bold text-stone-500">Play days</div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow">
            <h2 className="text-lg font-black text-stone-800">Progress by area</h2>
            <p className="text-sm font-bold text-stone-500">{totalRounds} rounds completed in total</p>
            <div className="mt-3 flex flex-col gap-3">
              {AREA_LABELS.map(({ area, label, emoji }) => {
                const s = progress.areas[area];
                const maxStars = Math.max(10, ...AREA_LABELS.map((x) => progress.areas[x.area].stars));
                return (
                  <div key={area}>
                    <div className="flex items-center justify-between text-sm font-bold text-stone-600">
                      <span>
                        {emoji} {label}
                      </span>
                      <span>
                        ⭐ {s.stars} · {s.rounds} rounds · {s.plays} plays
                      </span>
                    </div>
                    <div className="mt-1 h-3 overflow-hidden rounded-full bg-stone-100">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all"
                        style={{ width: `${Math.min(100, (s.stars / maxStars) * 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow">
            <h2 className="text-lg font-black text-stone-800">Learning path</h2>
            <p className="font-bold text-stone-600">
              {progress.pathDone.length} of 12 stops finished
            </p>
            <div className="mt-2 h-4 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full bg-green-400 transition-all"
                style={{ width: `${(progress.pathDone.length / 12) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow">
            <h2 className="text-lg font-black text-stone-800">About KidsPlay</h2>
            <p className="mt-1 text-sm font-medium text-stone-600">
              KidsPlay is 100% free — no ads, no in-app purchases, no accounts. All progress is stored
              only on this device (localStorage) and is never sent anywhere.
            </p>
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="mt-4 rounded-full bg-red-100 px-5 py-2.5 font-black text-red-600 active:scale-95"
              >
                Reset all progress
              </button>
            ) : (
              <div className="mt-4 flex items-center gap-2">
                <span className="font-bold text-red-600">Are you sure?</span>
                <button
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                  }}
                  className="rounded-full bg-red-500 px-4 py-2 font-black text-white active:scale-95"
                >
                  Yes, reset
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="rounded-full bg-stone-200 px-4 py-2 font-black text-stone-700 active:scale-95"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
