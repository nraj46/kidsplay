"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { COUNT_ANIMALS, pickRandom, shuffle } from "@/lib/gameContent";
import { NUMBER_WORDS } from "@/lib/content";
import { playFanfare, playOops, speak } from "@/lib/speech";
import { FinishScreen, GameShell, StarsRow, type GameProps } from "./GameShell";

function makeChoices(c: number): number[] {
  const opts = new Set<number>([c]);
  while (opts.size < 3) {
    const n = Math.max(1, Math.min(10, c + (Math.floor(Math.random() * 5) - 2)));
    opts.add(n);
  }
  return shuffle([...opts]);
}

export default function CountingFun({ onExit, onRound, targetRounds }: GameProps) {
  const [animal, setAnimal] = useState(() => pickRandom(COUNT_ANIMALS));
  const [count, setCount] = useState(() => 1 + Math.floor(Math.random() * 8));
  const [choices, setChoices] = useState<number[]>(() => makeChoices(count));
  const [rounds, setRounds] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const mistakesRef = useRef(0);

  const setup = useCallback((c: number) => {
    setChoices(makeChoices(c));
    mistakesRef.current = 0;
    setCelebrating(false);
    setWrong(null);
  }, []);

  useEffect(() => {
    speak("How many animals do you see? Count them!");
  }, []);

  const next = useCallback(() => {
    const a = pickRandom(COUNT_ANIMALS, animal);
    const c = 1 + Math.floor(Math.random() * 8);
    setAnimal(a);
    setCount(c);
    setup(c);
    speak("How many animals do you see? Count them!");
  }, [animal, setup]);

  const choose = (n: number) => {
    if (celebrating) return;
    if (n === count) {
      setCelebrating(true);
      playFanfare();
      speak(`${NUMBER_WORDS[count - 1]}! There are ${count}! Great counting!`);
      const stars = mistakesRef.current === 0 ? 3 : mistakesRef.current === 1 ? 2 : 1;
      setTimeout(() => {
        onRound(stars);
        const r = rounds + 1;
        setRounds(r);
        if (targetRounds && r >= targetRounds) {
          // finish handled below by render check
        } else {
          next();
        }
      }, 2200);
    } else {
      mistakesRef.current += 1;
      playOops();
      setWrong(n);
      speak("Let's count together. Touch each one!");
      setTimeout(() => setWrong(null), 500);
    }
  };

  const done = targetRounds !== undefined && rounds >= targetRounds && celebrating;
  if (targetRounds && rounds >= targetRounds) {
    return (
      <GameShell title="Counting Fun" mascot="milo" color="bg-amber-200" onExit={onExit}>
        <FinishScreen stars={3} message="Super counting! You finished this stop!" onDone={onExit} />
      </GameShell>
    );
  }
  void done;

  return (
    <GameShell title="Counting Fun" mascot="milo" color="bg-amber-200" onExit={onExit}>
      <div className="text-center">
        <button
          onClick={() => speak("How many animals do you see? Count them!")}
          className="rounded-full bg-white px-5 py-2 text-lg font-black text-stone-700 shadow"
        >
          🔊 How many do you see?
        </button>

        <div className="mx-auto mt-4 flex max-w-md flex-wrap items-center justify-center gap-2 rounded-3xl bg-white p-5 shadow-lg">
          {Array.from({ length: count }).map((_, i) => (
            <span key={i} className="animate-pop text-6xl" style={{ animationDelay: `${i * 60}ms` }}>
              {animal}
            </span>
          ))}
        </div>

        {celebrating ? (
          <div className="mt-6">
            <StarsRow count={3} />
            <p className="mt-2 text-4xl font-black text-green-600">
              {count} — {NUMBER_WORDS[count - 1]}! 🎉
            </p>
          </div>
        ) : (
          <div className="mt-6 flex justify-center gap-4">
            {choices.map((n) => (
              <button
                key={n}
                onClick={() => choose(n)}
                className={`h-20 w-20 rounded-full text-4xl font-black shadow-lg transition active:scale-90 ${
                  wrong === n ? "bg-red-200 text-red-600" : "bg-sky-400 text-white"
                }`}
                aria-label={`Number ${n}`}
              >
                {n}
              </button>
            ))}
          </div>
        )}

        {targetRounds && (
          <p className="mt-6 font-bold text-stone-500">
            Counting rounds: {rounds} / {targetRounds}
          </p>
        )}
      </div>
    </GameShell>
  );
}
