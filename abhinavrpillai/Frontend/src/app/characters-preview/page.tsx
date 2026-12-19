"use client";

import React, { useState } from "react";
import ThreeCharacter from "@/components/three-character";

const CHARACTERS = [
  {
    id: "miku",
    name: "Hatsune Miku (Your Upload — T-Pose)",
    modelPath: "/models/miku/source/ip-vocaloid__hatsune-miku__concept__tpose.glb",
    desc: "Unrigged static T-pose mesh (0 bones) with an attached 3D paint roller & bounce.",
    defaultAnim: "Idle",
    prop: "roller" as const,
  },
  {
    id: "fox",
    name: "Cute Fox (Khronos)",
    modelPath: "/models/Fox.glb",
    desc: "Cute low-poly animated fox with Survey, Walk & Run animations.",
    defaultAnim: "Walk",
  },
  {
    id: "bitmoji",
    name: "Bitmoji Cartoon (PlayCanvas)",
    modelPath: "/models/BitmojiWalk.glb",
    desc: "Cute stylized cartoon character with a smooth skeletal walk cycle.",
    defaultAnim: "Walk",
  },
  {
    id: "robot",
    name: "RobotExpressive",
    modelPath: "/models/RobotExpressive.glb",
    desc: "Cute expressive 3D robot with Walk, Run, Wave, Jump & Dance animations.",
    defaultAnim: "Walking",
  },
  {
    id: "michelle",
    name: "Michelle (Mixamo Human)",
    modelPath: "/models/Michelle.glb",
    desc: "Realistic 3D Mixamo human character with smooth skeletal animations.",
    defaultAnim: "Samba",
  },
  {
    id: "soldier",
    name: "Soldier (Mixamo Realistic)",
    modelPath: "/models/Soldier.glb",
    desc: "Realistic 3D human character with Walk, Run & Idle skeletal cycles.",
    defaultAnim: "Walk",
  },
  {
    id: "xbot",
    name: "Xbot (Futuristic Humanoid)",
    modelPath: "/models/Xbot.glb",
    desc: "Clean 3D humanoid figure with Walk, Run & Idle skeletal cycles.",
    defaultAnim: "walk",
  },
];

export default function CharactersPreviewPage() {
  const [facing, setFacing] = useState<"right" | "left" | "front">("right");
  const [animsByChar, setAnimsByChar] = useState<Record<string, string[]>>({});
  const [selectedAnim, setSelectedAnim] = useState<Record<string, string>>({});

  return (
    <div
      className="min-h-screen bg-[#fffbeb] text-slate-950 pt-24 pb-16 px-4 sm:px-8"
      style={{
        backgroundImage:
          "radial-gradient(rgba(15, 23, 42, 0.14) 1.5px, transparent 1.5px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white border-[3px] border-slate-950 shadow-[6px_6px_0px_#0f172a] rounded-2xl p-5">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded bg-yellow-300 border-2 border-slate-950 font-mono text-xs font-black">
              3D CHARACTER GALLERY
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">
              Choose Your 3D Character Model
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              All 4 models are real open-source Three.js GitHub 3D `.glb` characters with skeletal animations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(["left", "front", "right"] as const).map((dir) => (
              <button
                key={dir}
                onClick={() => setFacing(dir)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase border-2 border-slate-950 cursor-pointer transition ${
                  facing === dir
                    ? "bg-indigo-600 text-white shadow-[2px_2px_0px_#0f172a]"
                    : "bg-white text-slate-950"
                }`}
              >
                Face {dir}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHARACTERS.map((char) => {
            const avail = animsByChar[char.id] || [];
            const activeAnim = selectedAnim[char.id] || char.defaultAnim;
            return (
              <div
                key={char.id}
                className="bg-white border-[3px] border-slate-950 shadow-[6px_6px_0px_#0f172a] rounded-2xl p-5 flex flex-col items-center gap-4"
              >
                <div className="w-full flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-black">{char.name}</h2>
                    <p className="text-xs text-slate-600">{char.desc}</p>
                  </div>
                </div>

                <div className="w-full flex justify-center bg-amber-50/70 rounded-xl border-2 border-slate-950/20 py-2">
                  <ThreeCharacter
                    modelPath={char.modelPath}
                    animation={activeAnim}
                    facing={facing}
                    size={220}
                    prop={"prop" in char ? char.prop : "none"}
                    onAnimationsLoaded={(names) =>
                      setAnimsByChar((prev) => ({ ...prev, [char.id]: names }))
                    }
                  />
                </div>

                <div className="w-full flex flex-wrap gap-1.5 justify-center">
                  {avail.map((name) => (
                    <button
                      key={name}
                      onClick={() =>
                        setSelectedAnim((prev) => ({ ...prev, [char.id]: name }))
                      }
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border-2 border-slate-950 cursor-pointer ${
                        activeAnim === name
                          ? "bg-yellow-300 text-slate-950"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
