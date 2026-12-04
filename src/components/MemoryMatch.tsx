"use client";

import { useEffect, useRef, useState } from "react";
import { MEMORY_ANIMALS, shuffle } from "@/lib/gameContent";
import { playFanfare, playTone, speak } from "@/lib/speech";
import { FinishScreen, GameShell, type GameProps } from "./GameShell";

interface Card {
  id: number;
  emoji: string;
  matched: boolean;
}

const PAIRS = 6;

function makeDeck(): Card[] {
  const chosen = shuffle(MEMORY_ANIMALS).slice(0, PAIRS);
  return shuffle([...chosen, ...chosen].map((emoji, i) => ({ id: i, emoji, matched: false })));
}

export default function MemoryMatch({ onExit, onRound, targetRounds }: GameProps) {
  const [cards, setCards] = useState<Card[]>(makeDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [gamesDone, setGamesDone] = useState(0);
  const movesRef = useRef(0);

  const newGame = () => {
    setCards(makeDeck());
    setFlipped([]);
    setMatchedCount(0);
    movesRef.current = 0;
    speak("Find the matching animals! Tap a card.");
  };

  useEffect(() => {
    speak("Find the matching animals! Tap a card.");
  }, []);

  const flip = (idx: number) => {
    if (lock || flipped.includes(idx) || cards[idx].matched) return;
    playTone(520 + idx * 20, 0.15, "sine", 0.2);
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      movesRef.current += 1;
      const [a, b] = next;
      if (cards[a].emoji === cards[b].emoji) {
        setCards((cs) => cs.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c)));
        const mc = matchedCount + 1;
        setMatchedCount(mc);
        setFlipped([]);
        playTone(880, 0.3, "triangle", 0.3);
        speak("You found a pair!");
        if (mc === PAIRS) {
          playFanfare();
          speak("Wow! You found all the pairs!");
          const stars = movesRef.current <= 9 ? 3 : movesRef.current <= 13 ? 2 : 1;
          setTimeout(() => {
            onRound(stars);
            setGamesDone((g) => g + 1);
          }, 1600);
        }
      } else {
        setLock(true);
        setTimeout(() => {
          setFlipped([]);
          setLock(false);
        }, 900);
      }
    }
  };

  const finishedAll = matchedCount === PAIRS;
  const reachedTarget = targetRounds !== undefined && gamesDone >= targetRounds;

  if (reachedTarget) {
    return (
      <GameShell title="Memory Match" mascot="olive" color="bg-teal-200" onExit={onExit}>
        <FinishScreen stars={3} message="What a super memory! You finished this stop!" onDone={onExit} />
      </GameShell>
    );
  }

  return (
    <GameShell title="Memory Match" mascot="olive" color="bg-teal-200" onExit={onExit}>
      <div className="text-center">
        <p className="text-xl font-bold text-stone-600">Find the matching pairs! 🃏</p>
        <div className="mx-auto mt-4 grid max-w-md grid-cols-4 gap-3">
          {cards.map((card, i) => {
            const faceUp = flipped.includes(i) || card.matched;
            return (
              <button
                key={card.id}
                onClick={() => flip(i)}
                className={`flex aspect-square items-center justify-center rounded-2xl text-5xl shadow-md transition active:scale-95 ${
                  card.matched
                    ? "bg-green-200 ring-4 ring-green-400"
                    : faceUp
                      ? "bg-white"
                      : "bg-teal-400 text-white"
                }`}
                aria-label={faceUp ? card.emoji : "Hidden card"}
              >
                {faceUp ? card.emoji : "❓"}
              </button>
            );
          })}
        </div>
        <p className="mt-4 font-bold text-stone-500">
          Pairs found: {matchedCount} / {PAIRS}
        </p>
        {finishedAll && !reachedTarget && (
          <button
            onClick={newGame}
            className="mt-3 min-h-14 rounded-full bg-green-500 px-8 text-xl font-black text-white shadow-lg active:scale-95"
          >
            ▶️ Play again
          </button>
        )}
      </div>
    </GameShell>
  );
}
