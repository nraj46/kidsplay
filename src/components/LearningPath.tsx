"use client";

import type { Area } from "@/lib/progress";
import { Mascot, MASCOTS } from "./Mascots";
import { speak } from "@/lib/speech";

export type GameId = "letters" | "counting" | "shapes" | "words" | "memory" | "music" | "drawing";

export interface PathNode {
  id: string;
  label: string;
  game: GameId;
  area: Area;
  targetRounds: number;
}

export interface Land {
  id: string;
  name: string;
  emoji: string;
  mascot: string;
  color: string;
  headerColor: string;
  nodes: PathNode[];
}

export const LANDS: Land[] = [
  {
    id: "letters",
    name: "Letters Land",
    emoji: "🔤",
    mascot: "pip",
    color: "bg-emerald-100",
    headerColor: "bg-emerald-400",
    nodes: [
      { id: "letters-1", label: "First Letters", game: "letters", area: "letters", targetRounds: 2 },
      { id: "letters-2", label: "Word Builder", game: "letters", area: "letters", targetRounds: 3 },
      { id: "letters-3", label: "Letter Star", game: "letters", area: "letters", targetRounds: 4 },
    ],
  },
  {
    id: "numbers",
    name: "Number Island",
    emoji: "🔢",
    mascot: "milo",
    color: "bg-amber-100",
    headerColor: "bg-amber-400",
    nodes: [
      { id: "numbers-1", label: "Count With Me", game: "counting", area: "numbers", targetRounds: 2 },
      { id: "numbers-2", label: "Number Explorer", game: "counting", area: "numbers", targetRounds: 3 },
      { id: "numbers-3", label: "Counting Captain", game: "counting", area: "numbers", targetRounds: 4 },
    ],
  },
  {
    id: "shapes",
    name: "Shapes & Colors Park",
    emoji: "🔷",
    mascot: "olive",
    color: "bg-violet-100",
    headerColor: "bg-violet-400",
    nodes: [
      { id: "shapes-1", label: "Shape Spotter", game: "shapes", area: "shapes", targetRounds: 2 },
      { id: "shapes-2", label: "Color Hunter", game: "shapes", area: "shapes", targetRounds: 3 },
      { id: "shapes-3", label: "Shape Master", game: "shapes", area: "shapes", targetRounds: 4 },
    ],
  },
  {
    id: "words",
    name: "First Words Meadow",
    emoji: "🌼",
    mascot: "faye",
    color: "bg-orange-100",
    headerColor: "bg-orange-400",
    nodes: [
      { id: "words-1", label: "My First Word", game: "words", area: "words", targetRounds: 2 },
      { id: "words-2", label: "Word Friend", game: "words", area: "words", targetRounds: 2 },
      { id: "words-3", label: "Word Wizard", game: "words", area: "words", targetRounds: 3 },
    ],
  },
];

export default function LearningPath({
  pathDone,
  onPlayNode,
  onBack,
}: {
  pathDone: string[];
  onPlayNode: (node: PathNode, land: Land) => void;
  onBack: () => void;
}) {
  const totalNodes = LANDS.reduce((n, l) => n + l.nodes.length, 0);
  const doneCount = LANDS.reduce((n, l) => n + l.nodes.filter((nd) => pathDone.includes(nd.id)).length, 0);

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
        <h1 className="text-2xl font-black text-stone-800">🗺️ My Learning Path</h1>
      </div>
      <p className="font-bold text-stone-600">
        Follow the path and collect stars! ⭐ {doneCount} of {totalNodes} stops finished
      </p>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-stone-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all"
          style={{ width: `${totalNodes ? (doneCount / totalNodes) * 100 : 0}%` }}
        />
      </div>

      {LANDS.map((land, li) => {
        const mascot = MASCOTS.find((m) => m.id === land.mascot);
        return (
          <section key={land.id} className={`mt-6 overflow-hidden rounded-3xl shadow-lg ${land.color}`}>
            <div className={`flex items-center gap-3 px-4 py-3 ${land.headerColor}`}>
              <Mascot id={land.mascot} size={52} />
              <div>
                <h2 className="text-xl font-black text-white drop-shadow">
                  {land.emoji} {land.name}
                </h2>
                <p className="text-sm font-bold text-white/90">with {mascot?.name}</p>
              </div>
            </div>

            {/* winding path of nodes */}
            <div className="relative px-4 py-5">
              <div className="absolute top-0 bottom-0 left-1/2 w-3 -translate-x-1/2 rounded bg-white/50" aria-hidden />
              <div className="relative flex flex-col gap-6">
                {land.nodes.map((node, ni) => {
                  const done = pathDone.includes(node.id);
                  const prevDone = ni === 0 || pathDone.includes(land.nodes[ni - 1].id);
                  const unlocked = done || prevDone;
                  const align = (ni + li) % 2 === 0 ? "self-start ml-2" : "self-end mr-2";
                  return (
                    <div key={node.id} className={`${align} flex flex-col items-center`}>
                      <button
                        disabled={!unlocked}
                        onClick={() => {
                          speak(`${land.name}! ${node.label}!`);
                          onPlayNode(node, land);
                        }}
                        className={`flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 text-center shadow-lg transition active:scale-95 ${
                          done
                            ? "border-green-600 bg-green-400 text-white"
                            : unlocked
                              ? "animate-floaty border-white bg-white text-stone-700"
                              : "border-stone-200 bg-stone-200 text-stone-400"
                        }`}
                        aria-label={`${node.label}${done ? " (finished)" : unlocked ? "" : " (locked)"}`}
                      >
                        <span className="text-3xl">{done ? "⭐" : unlocked ? land.emoji : "🔒"}</span>
                        <span className="px-1 text-[11px] leading-tight font-black">{node.label}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
