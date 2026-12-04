"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FIRST_WORDS, LETTER_WORDS, pickRandom, shuffle, type WordItem } from "@/lib/gameContent";
import { playFanfare, playOops, speak, speakLetter } from "@/lib/speech";
import { FinishScreen, GameShell, StarsRow, type GameProps } from "./GameShell";

interface Tile {
  id: number;
  letter: string;
  used: boolean;
}

function makeTiles(w: WordItem): Tile[] {
  const letters = w.word.split("");
  // add 0-2 decoy letters for longer words to make it fun, not hard
  const decoys =
    w.word.length >= 5
      ? shuffle("ABCDEFGH".split("").filter((l) => !letters.includes(l))).slice(0, 2)
      : [];
  return shuffle([...letters, ...decoys].map((letter, i) => ({ id: i, letter, used: false })));
}

export default function TalkingLetters({
  onExit,
  onRound,
  targetRounds,
  variant = "letters",
}: GameProps & { variant?: "letters" | "words" }) {
  const words = variant === "words" ? FIRST_WORDS : LETTER_WORDS;
  const [item, setItem] = useState<WordItem>(() => pickRandom(words));
  const [tiles, setTiles] = useState<Tile[]>(() => makeTiles(item));
  const [placed, setPlaced] = useState<string[]>([]);
  const [rounds, setRounds] = useState(0);
  const [wrongTap, setWrongTap] = useState<number | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const [finished, setFinished] = useState(false);
  const mistakesRef = useRef(0);

  const setup = useCallback((w: WordItem) => {
    setTiles(makeTiles(w));
    setPlaced([]);
    mistakesRef.current = 0;
    setCelebrating(false);
  }, []);

  useEffect(() => {
    speak(`Let's spell ${item.word}! ${item.hint}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextWord = useCallback(() => {
    const w = pickRandom(words, item);
    setItem(w);
    setup(w);
    speak(`Let's spell ${w.word}! ${w.hint}.`);
  }, [item, setup, words]);

  const tapTile = (tile: Tile) => {
    if (tile.used || celebrating) return;
    const needed = item.word[placed.length];
    speakLetter(tile.letter);
    if (tile.letter === needed) {
      const newPlaced = [...placed, tile.letter];
      setTiles((ts) => ts.map((t) => (t.id === tile.id ? { ...t, used: true } : t)));
      setPlaced(newPlaced);
      if (newPlaced.length === item.word.length) {
        setCelebrating(true);
        playFanfare();
        const stars = mistakesRef.current === 0 ? 3 : mistakesRef.current <= 2 ? 2 : 1;
        setTimeout(() => speak(`Hooray! You spelled ${item.word}!`), 350);
        setTimeout(() => {
          onRound(stars);
          const newRounds = rounds + 1;
          setRounds(newRounds);
          if (targetRounds && newRounds >= targetRounds) {
            setFinished(true);
          } else {
            nextWord();
          }
        }, 2400);
      }
    } else {
      mistakesRef.current += 1;
      playOops();
      setWrongTap(tile.id);
      setTimeout(() => setWrongTap(null), 450);
    }
  };

  const wordLetters = useMemo(() => item.word.split(""), [item]);

  if (finished) {
    return (
      <GameShell title={variant === "words" ? "First Words" : "Talking Letters"} mascot="pip" color="bg-emerald-200" onExit={onExit}>
        <FinishScreen stars={3} message="You finished this stop on the path!" onDone={onExit} />
      </GameShell>
    );
  }

  return (
    <GameShell title={variant === "words" ? "First Words" : "Talking Letters"} mascot="pip" color="bg-emerald-200" onExit={onExit}>
      <div className="text-center">
        <div className={`inline-block rounded-3xl bg-white px-8 py-4 shadow-lg ${celebrating ? "animate-pop" : ""}`}>
          <div className="text-8xl">{item.emoji}</div>
          <button
            onClick={() => speak(item.word)}
            className="mt-1 text-lg font-bold text-sky-600 underline decoration-dotted"
            aria-label={`Hear the word ${item.word}`}
          >
            🔊 Hear the word
          </button>
        </div>

        {/* slots */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {wordLetters.map((letter, i) => (
            <div
              key={i}
              className={`flex h-16 w-14 items-center justify-center rounded-2xl border-4 text-3xl font-black sm:h-20 sm:w-16 ${
                placed[i]
                  ? "border-green-500 bg-green-100 text-green-700"
                  : "border-dashed border-stone-300 bg-white text-transparent"
              }`}
            >
              {placed[i] ?? letter}
            </div>
          ))}
        </div>

        {celebrating ? (
          <div className="mt-6">
            <StarsRow count={3} />
            <p className="mt-2 text-3xl font-black text-green-600">
              {item.word.split("").join(" · ")} — {item.word}! 🎉
            </p>
          </div>
        ) : (
          <>
            <p className="mt-5 text-xl font-bold text-stone-600">Tap the letters in order!</p>
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              {tiles.map((tile) => (
                <button
                  key={tile.id}
                  onClick={() => tapTile(tile)}
                  disabled={tile.used}
                  className={`h-16 w-16 rounded-2xl text-3xl font-black shadow-md transition active:scale-90 ${
                    tile.used
                      ? "bg-stone-200 text-stone-300 shadow-none"
                      : wrongTap === tile.id
                        ? "bg-red-200 text-red-600"
                        : "bg-amber-300 text-stone-800"
                  }`}
                  aria-label={`Letter ${tile.letter}`}
                >
                  {tile.letter}
                </button>
              ))}
            </div>
          </>
        )}

        {targetRounds ? (
          <p className="mt-6 font-bold text-stone-500">
            Words spelled: {rounds} / {targetRounds}
          </p>
        ) : (
          <button
            onClick={nextWord}
            className="mt-6 min-h-12 rounded-full bg-sky-500 px-6 font-black text-white shadow active:scale-95"
          >
            🔀 New word
          </button>
        )}
      </div>
    </GameShell>
  );
}
