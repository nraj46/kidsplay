"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ClassicPlay from "@/components/ClassicPlay";
import CountingFun from "@/components/CountingFun";
import DrawingCanvas from "@/components/DrawingCanvas";
import LearningPath, { type Land, type PathNode } from "@/components/LearningPath";
import { Mascot, MASCOTS } from "@/components/Mascots";
import MemoryMatch from "@/components/MemoryMatch";
import MusicToy from "@/components/MusicToy";
import ParentArea from "@/components/ParentArea";
import ShapeMatch from "@/components/ShapeMatch";
import TalkingLetters from "@/components/TalkingLetters";
import {
  loadProgress,
  recordPathNode,
  recordPlay,
  recordRound,
  recordSession,
  resetProgress,
  saveProgress,
  type Area,
  type Progress,
} from "@/lib/progress";
import { speak } from "@/lib/speech";

type Screen = "home" | "path" | "parents" | "classic" | "game";

interface Launch {
  game: PathNode["game"];
  area: Area;
  targetRounds?: number;
  nodeId?: string;
  returnTo: "home" | "path";
}

const GAME_CARDS: { game: PathNode["game"]; area: Area; title: string; emoji: string; color: string; mascot: string }[] = [
  { game: "letters", area: "letters", title: "Talking Letters", emoji: "🔤", color: "bg-emerald-300", mascot: "pip" },
  { game: "counting", area: "numbers", title: "Counting Fun", emoji: "🔢", color: "bg-amber-300", mascot: "milo" },
  { game: "shapes", area: "shapes", title: "Shapes & Colors", emoji: "🔷", color: "bg-violet-300", mascot: "olive" },
  { game: "words", area: "words", title: "First Words", emoji: "🌼", color: "bg-orange-300", mascot: "faye" },
  { game: "memory", area: "memory", title: "Memory Match", emoji: "🃏", color: "bg-teal-300", mascot: "olive" },
  { game: "music", area: "music", title: "Music Toy", emoji: "🎹", color: "bg-pink-300", mascot: "faye" },
  { game: "drawing", area: "drawing", title: "Drawing Fun", emoji: "🎨", color: "bg-sky-300", mascot: "faye" },
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [progress, setProgress] = useState<Progress | null>(null);
  const [launch, setLaunch] = useState<Launch | null>(null);
  const roundsRef = useRef(0);

  useEffect(() => {
    const p = recordSession(loadProgress());
    saveProgress(p);
    // one-time hydration from localStorage after mount (client-only data)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(p);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const next = fn(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const launchGame = useCallback(
    (l: Launch) => {
      roundsRef.current = 0;
      setLaunch(l);
      update((p) => recordPlay(p, l.area));
      setScreen("game");
    },
    [update]
  );

  const handleRound = useCallback(
    (stars: number) => {
      if (!launch) return;
      roundsRef.current += 1;
      update((p) => recordRound(p, launch.area, stars));
    },
    [launch, update]
  );

  const exitGame = useCallback(() => {
    if (launch?.nodeId && launch.targetRounds && roundsRef.current >= launch.targetRounds) {
      update((p) => recordPathNode(p, launch.nodeId!));
    }
    const back = launch?.returnTo ?? "home";
    setLaunch(null);
    setScreen(back);
  }, [launch, update]);

  const playNode = useCallback(
    (node: PathNode, _land: Land) => {
      void _land;
      launchGame({
        game: node.game,
        area: node.area,
        targetRounds: node.targetRounds,
        nodeId: node.id,
        returnTo: "path",
      });
    },
    [launchGame]
  );

  if (!progress) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="animate-floaty text-6xl">🎈</div>
      </main>
    );
  }

  if (screen === "game" && launch) {
    const common = { onExit: exitGame, onRound: handleRound, targetRounds: launch.targetRounds };
    switch (launch.game) {
      case "letters":
        return <TalkingLetters {...common} variant="letters" />;
      case "words":
        return <TalkingLetters {...common} variant="words" />;
      case "counting":
        return <CountingFun {...common} />;
      case "shapes":
        return <ShapeMatch {...common} />;
      case "memory":
        return <MemoryMatch {...common} />;
      case "music":
        return <MusicToy onExit={exitGame} onRound={handleRound} />;
      case "drawing":
        return <DrawingCanvas onExit={exitGame} onRound={handleRound} />;
    }
  }

  if (screen === "path") {
    return (
      <main className="min-h-screen bg-gradient-to-b from-sky-100 to-amber-50">
        <LearningPath pathDone={progress.pathDone} onPlayNode={playNode} onBack={() => setScreen("home")} />
      </main>
    );
  }

  if (screen === "parents") {
    return (
      <main className="min-h-screen bg-gradient-to-b from-sky-100 to-amber-50">
        <ParentArea
          progress={progress}
          onReset={() => setProgress(resetProgress())}
          onBack={() => setScreen("home")}
        />
      </main>
    );
  }

  if (screen === "classic") {
    return (
      <div>
        <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-3 py-3">
          <button
            onClick={() => setScreen("home")}
            aria-label="Back home"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl font-black shadow active:scale-95"
          >
            ←
          </button>
          <h1 className="text-2xl font-black text-stone-800">🎈 Classic Play</h1>
        </div>
        <ClassicPlay />
      </div>
    );
  }

  // ---- Home hub ----
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-pink-50">
      <div className="mx-auto w-full max-w-2xl px-3 pb-10">
        <header className="pt-5 text-center">
          <h1 className="text-4xl font-black tracking-tight text-stone-800">
            🌈 Kids<span className="text-rose-500">Play</span>
          </h1>
          <p className="mt-1 font-bold text-stone-500">Learn, play, and collect stars!</p>
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 font-black text-amber-500 shadow">
            ⭐ {progress.totalStars} stars
          </div>
        </header>

        {/* mascot welcome */}
        <button
          onClick={() =>
            speak("Hello friend! I am Pip, and these are my friends Milo, Olive, and Faye. Let's play and learn together!")
          }
          className="mt-5 flex w-full items-end justify-center gap-1 rounded-3xl bg-white px-4 pt-4 pb-2 shadow-lg transition active:scale-[0.99]"
          aria-label="Hear a hello from the mascots"
        >
          {MASCOTS.map((m, i) => (
            <div key={m.id} className={i % 2 ? "animate-floaty" : ""} style={{ animationDelay: `${i * 0.4}s` }}>
              <Mascot id={m.id} size={76} />
              <p className="text-center text-xs font-black text-stone-600">{m.name.split(" ")[0]}</p>
            </div>
          ))}
          <span className="sr-only">Tap to hear hello</span>
        </button>
        <p className="mt-1.5 text-center text-sm font-bold text-stone-400">👆 Tap us to say hello!</p>

        {/* learning path */}
        <button
          onClick={() => {
            speak("Let's follow the learning path!");
            setScreen("path");
          }}
          className="mt-5 flex w-full items-center gap-4 rounded-3xl bg-gradient-to-r from-green-400 to-emerald-500 p-5 text-left shadow-lg transition active:scale-[0.99]"
        >
          <span className="text-5xl">🗺️</span>
          <span>
            <span className="block text-2xl font-black text-white">My Learning Path</span>
            <span className="block font-bold text-white/90">
              {progress.pathDone.length} of 12 stops finished — keep going!
            </span>
          </span>
          <span className="ml-auto text-3xl text-white">➡️</span>
        </button>

        {/* games hub */}
        <h2 className="mt-7 text-2xl font-black text-stone-800">🎮 Games</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {GAME_CARDS.map((card) => (
            <button
              key={card.game}
              onClick={() => launchGame({ game: card.game, area: card.area, returnTo: "home" })}
              className={`${card.color} flex min-h-32 flex-col items-center justify-center gap-1 rounded-3xl p-3 shadow-lg transition active:scale-95`}
            >
              <Mascot id={card.mascot} size={52} />
              <span className="text-lg leading-tight font-black text-stone-800">
                {card.emoji} {card.title}
              </span>
              <span className="text-sm font-bold text-stone-600">
                ⭐ {progress.areas[card.area].stars}
              </span>
            </button>
          ))}
          <button
            onClick={() => setScreen("classic")}
            className="flex min-h-32 flex-col items-center justify-center gap-1 rounded-3xl bg-indigo-300 p-3 shadow-lg transition active:scale-95"
          >
            <span className="text-5xl">🎈</span>
            <span className="text-lg leading-tight font-black text-stone-800">Classic Play</span>
            <span className="text-sm font-bold text-stone-600">ABC · 123 · Piano · Puzzles</span>
          </button>
        </div>

        {/* parents */}
        <button
          onClick={() => setScreen("parents")}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-stone-800 py-3.5 font-black text-white shadow-lg transition active:scale-[0.99]"
        >
          👨‍👩‍👧 Grown-ups: Parent Dashboard
        </button>

        <p className="mt-5 text-center text-sm font-bold text-stone-400">
          100% free · No ads · No purchases · Made for ages 3–6
        </p>
      </div>
    </main>
  );
}
