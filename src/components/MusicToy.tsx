"use client";

import { useEffect, useRef, useState } from "react";
import { NOTES, SCALE_SONG, TWINKLE } from "@/lib/content";
import { playTone, speak } from "@/lib/speech";
import { GameShell, type GameProps } from "./GameShell";

const ANIMAL_SOUNDS: { emoji: string; name: string; freqs: number[] }[] = [
  { emoji: "🐶", name: "Dog", freqs: [300, 220] },
  { emoji: "🐱", name: "Cat", freqs: [700, 900] },
  { emoji: "🐮", name: "Cow", freqs: [180, 150] },
  { emoji: "🦆", name: "Duck", freqs: [420, 380] },
  { emoji: "🐸", name: "Frog", freqs: [200, 200] },
  { emoji: "🦁", name: "Lion", freqs: [140, 110] },
];

export default function MusicToy({ onExit, onRound }: GameProps) {
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [taps, setTaps] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const rewardedRef = useRef(false);

  useEffect(() => {
    speak("Welcome to Music Land! Tap the rainbow keys, or press a song button!");
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const reward = () => {
    setTaps((t) => {
      const next = t + 1;
      if (next >= 8 && !rewardedRef.current) {
        rewardedRef.current = true;
        onRound(2);
      }
      return next;
    });
  };

  const tapKey = (i: number) => {
    playTone(NOTES[i].freq, 0.7);
    setActive(i);
    setTimeout(() => setActive((a) => (a === i ? null : a)), 220);
    reward();
  };

  const animalSound = (a: (typeof ANIMAL_SOUNDS)[number]) => {
    speak(a.name);
    a.freqs.forEach((f, i) => setTimeout(() => playTone(f, 0.22, "square", 0.22), i * 160));
    reward();
  };

  const playSong = (song: number[], label: string) => {
    if (playing) return;
    setPlaying(true);
    speak(label);
    song.forEach((n, i) => {
      timers.current.push(
        setTimeout(() => {
          playTone(NOTES[n].freq, 0.5);
          setActive(n);
        }, 500 + i * 340)
      );
    });
    timers.current.push(
      setTimeout(() => {
        setPlaying(false);
        setActive(null);
        if (!rewardedRef.current) {
          rewardedRef.current = true;
          onRound(2);
        }
      }, 500 + song.length * 340)
    );
  };

  return (
    <GameShell title="Music Toy" mascot="faye" color="bg-pink-200" onExit={onExit}>
      <div className="text-center">
        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => playSong(TWINKLE, "Twinkle twinkle little star!")}
            disabled={playing}
            className="min-h-12 rounded-full bg-violet-500 px-5 font-black text-white shadow active:scale-95 disabled:opacity-50"
          >
            ⭐ Twinkle Song
          </button>
          <button
            onClick={() => playSong(SCALE_SONG, "Sa Re Ga Ma! Sing along!")}
            disabled={playing}
            className="min-h-12 rounded-full bg-sky-500 px-5 font-black text-white shadow active:scale-95 disabled:opacity-50"
          >
            🎶 Sa Re Ga Ma
          </button>
        </div>

        {/* rainbow keys */}
        <div className="mt-5 grid grid-cols-8 gap-1.5 sm:gap-2">
          {NOTES.map((note, i) => (
            <button
              key={note.name}
              onPointerDown={() => tapKey(i)}
              className={`${note.color} flex h-36 flex-col items-center justify-end rounded-b-2xl pb-2 font-black text-white shadow-md transition sm:h-44 ${
                active === i ? "scale-95 brightness-125" : ""
              }`}
              aria-label={`Note ${note.name}`}
            >
              <span className="text-sm sm:text-base">{note.name}</span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-xl font-bold text-stone-600">Animal sounds band! 🎺</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {ANIMAL_SOUNDS.map((a) => (
            <button
              key={a.name}
              onClick={() => animalSound(a)}
              className="h-20 w-20 rounded-3xl bg-white text-5xl shadow-lg transition active:scale-90"
              aria-label={`${a.name} sound`}
            >
              {a.emoji}
            </button>
          ))}
        </div>
        <p className="mt-5 font-bold text-stone-400">Sounds played: {taps}</p>
      </div>
    </GameShell>
  );
}
