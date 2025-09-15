"use client";
import Image from "next/image";
import Jack from "../../public/jack.png";
import Snowman from "../../public/snowman.png";
import React, { useEffect, useState } from "react";
import { useBattleState } from "./battleLogic";


export default function Home() {
  const {
    snowmanHealth,
    jackHealth,
    flyAway,
    dialog,
    jackEffects,
    snowmanEffects,
    jacksMoves,
    lastSnowmanMoveInfo,
    handleMove,
    handleRestart
  } = useBattleState();

  // Local state to control snowman info text visibility and animation
  const [showSnowmanInfo, setShowSnowmanInfo] = useState(false);
  const [infoKey, setInfoKey] = useState(0);

  useEffect(() => {
    if (lastSnowmanMoveInfo) {
      setShowSnowmanInfo(true);
      setInfoKey((k) => k + 1);
      const timeout = setTimeout(() => setShowSnowmanInfo(false), 1200);
      return () => clearTimeout(timeout);
    } else {
      setShowSnowmanInfo(false);
    }
  }, [lastSnowmanMoveInfo]);

  return (
    <div>
      {/* Show dialog for lose, win, or fly events */}
      {dialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded shadow-lg flex flex-col items-center">
            {(() => {
              const colorMap: Record<string, string> = {
                red: 'text-red-700',
                green: 'text-green-700',
                blue: 'text-blue-700',
              };
              return (
                <div className={`text-2xl font-bold mb-4 ${colorMap[dialog.color] || 'text-black'}`}>
                  {dialog.message}
                </div>
              );
            })()}
            <button
              className="px-4 py-2 rounded text-white font-semibold bg-red-600 hover:bg-red-700"
              onClick={handleRestart}
            >
              {dialog.button}
            </button>
          </div>
        </div>
      )}
      <div className="flex flex-row items-start justify-center gap-16 mt-8">
        {/* Jack Section */}
        <div className="w-[30%] flex flex-col items-center text-xl">
          <div className="flex flex-col items-center">
            <div className={`relative transition-transform duration-[1000ms]${flyAway ? ' -translate-y-[120vh]' : ''}`} style={{ willChange: 'transform' }}>
              <Image src={Jack} alt="Picture of Jack" width={300} height={300} />
              <div className="w-60 h-5 bg-gray-300 overflow-hidden mt-4 mb-1 border border-gray-400">
                <div
                  className="h-full bg-green-500 transition-all duration-300"
                  style={{ width: `${jackHealth}%` }}
                ></div>
              </div>
              <div id="jackHealth" className="font-bold mb-2 text-sm">{jackHealth} Health</div>
            </div>
            {jackEffects.map((effect) => (
              <Image
                key={effect.id}
                src={effect.src}
                alt={effect.alt}
                className="absolute top-1/4 w-16 h-16 pointer-events-none animate-jack-throw"
                style={{ zIndex: 1 }}
              />
            ))}
          </div>
          <div className="flex flex-row gap-2 mt-2">
            {jacksMoves.map((move, idx) => (
              <button
                key={idx}
                className={'bg-gray-200 pl-2 pr-2 pt-1 pb-1 rounded border border-gray-300 hover:bg-gray-100 text-sm'}
                onClick={() => handleMove(move.name)}
              >
                {move.label}
              </button>
            ))}
          </div>
        </div>
        {/* Snowman Section */}
        <div className="w-[30%] flex flex-col items-center text-xl">
          <div className="flex flex-col items-center">
            <Image src={Snowman} alt="Picture of Snowman" width={300} height={300} />
            <div className="w-60 h-5 bg-gray-300 overflow-hidden mt-4 mb-1 border border-gray-400">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${snowmanHealth}%` }}
              ></div>
            </div>
            <div id="snowmanHealth" className="font-bold mb-2 text-sm">{snowmanHealth} Health</div>
          </div>
          {snowmanEffects.map((effect) => (
            <Image
              key={effect.id}
              src={effect.src}
              alt={effect.alt}
              className="absolute top-1/4 left-2/3 w-16 h-16 pointer-events-none animate-snowman-throw"
              style={{ zIndex: 1 }}
            />
          ))}
            {lastSnowmanMoveInfo && (
              <div
                key={infoKey}
                className="mt-2 text-center text-base text-blue-800 font-semibold animate-snowman-move-info"
              >
                Snowman hit you with <span className="font-bold">{lastSnowmanMoveInfo.name}</span> for <span className="font-bold">{lastSnowmanMoveInfo.damage}</span> damage
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
