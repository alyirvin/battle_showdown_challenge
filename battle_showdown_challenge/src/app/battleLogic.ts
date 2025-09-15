  // ...existing code...
import React from "react";
import { useState, useEffect } from "react";
import Heart from "../../public/Heart.png";
import Labubu from "../../public/labubu.png";
import Snowball from "../../public/Snowball.png";
import IceCream from "../../public/IceCream.png";
import Carrot from "../../public/Carrot.png";
import Stick from "../../public/Stick.png";
import { StaticImageData } from "next/image";

export function useBattleState() {
  const [snowmanHealth, setSnowmanHealth] = useState(100);
  const [jackHealth, setJackHealth] = useState(100);
  const [flyAway, setFlyAway] = useState(false);
  const [dialog, setDialog] = useState<null | { type: "lose" | "fly" | "win"; message: string; color: string; button: string }> (null);
  const [jackEffects, setJackEffects] = React.useState<{ id: string; src: StaticImageData; alt: string }[]>([]);
  const [snowmanEffects, setSnowmanEffects] = React.useState<{ id: string; src: StaticImageData; alt: string }[]>([]);
  const [lastSnowmanMoveInfo, setLastSnowmanMoveInfo] = React.useState<{ name: string; damage: number } | null>(null);
  const effectIdRef = React.useRef(0);

  // Generic effect animation handler
  function handleJackEffectAnimation(effect: { src: StaticImageData; alt: string }) {
    effectIdRef.current += 1;
    const id = `jack-effect-${effect.alt}-${effectIdRef.current}-${Date.now()}`;
    setJackEffects((prev) => [...prev, { ...effect, id }]);
    setTimeout(() => {
      setJackEffects((prev) => prev.filter((e) => e.id !== id));
    }, 1000);
  }

  function handleSnowmanEffectAnimation(effect: { src: StaticImageData; alt: string }) {
    effectIdRef.current += 1;
    const id = `snowman-effect-${effect.alt}-${effectIdRef.current}-${Date.now()}`;
    setSnowmanEffects((prev) => [...prev, { ...effect, id }]);
    setTimeout(() => {
      setSnowmanEffects((prev) => prev.filter((e) => e.id !== id));
    }, 1000);
  }

  // Show lose dialog when Jack dies
  useEffect(() => {
    if (jackHealth === 0) {
      setDialog({ type: "lose", message: "You died", color: "red", button: "Restart Round" });
    }
  }, [jackHealth]);

  // Show win dialog when snowman dies
  useEffect(() => {
    if (snowmanHealth === 0) {
      setDialog({ type: "win", message: "You win! The snowman is defeated!", color: "green", button: "Restart Round" });
    }
  }, [snowmanHealth]);

  function handleRizz() {
    setSnowmanHealth((prev) => (prev - 10 >= 0 ? prev - 10 : 0));
  }
  // Map move names to their handler functions and effect info
  function handlePerformative() {
    setSnowmanHealth((prev) => (prev - 20 >= 0 ? prev - 20 : 0));
  }
  function handleSelfDestruct() {
    setJackHealth(0);
  }
  function handleFly() {
    setFlyAway(true);
    setTimeout(() => {
      setDialog({ type: "fly", message: "Jack went off the screen, you lose the round!", color: "red", button: "Restart Round" });
    }, 1000);
  }
  const jackMoveHandlers: Record<string, { fn: () => void; effect?: { src: StaticImageData; alt: string; className?: string } }> = {
    'Rizz': {
      fn: handleRizz,
      effect: {
        src: Heart,
        alt: 'Heart'
      },
    },
    'Performative': { fn: handlePerformative,
      effect: {
        src: Labubu,
        alt: 'Labubu'
      },
     },
    'Self Destruct': { fn: handleSelfDestruct },
    'Fly': { fn: handleFly },
  };

  const snowmanMoveHandlers: Record<string, { fn: () => void; effect: { src: StaticImageData; alt: string }; damage: number }> = {
    'Snowball': {
      fn: () => setJackHealth((prev) => (prev - 5 >= 0 ? prev - 5 : 0)),
      effect: { src: Snowball, alt: 'Snowball' },
      damage: 5,
    },
    'Ice Cream': {
      fn: () => setJackHealth((prev) => (prev - 10 >= 0 ? prev - 10 : 0)),
      effect: { src: IceCream, alt: 'Ice Cream' },
      damage: 10,
    },
    'Carrot': {
      fn: () => setJackHealth((prev) => (prev - 15 >= 0 ? prev - 15 : 0)),
      effect: { src: Carrot, alt: 'Carrot' },
      damage: 15,
    },
    'Stick': {
      fn: () => setJackHealth((prev) => (prev - 20 >= 0 ? prev - 20 : 0)),
      effect: { src: Stick, alt: 'Stick' },
      damage: 20,
    },
  };

  // Moves array with just names and labels
  const jacksMoves = [
    { name: 'Rizz', label: 'Rizz - 10' },
    { name: 'Performative', label: 'Performative - 20' },
    { name: 'Self Destruct', label: 'Self Destruct - 100' },
    { name: 'Fly', label: 'Fly - ???' },
  ];

  // General move handler
  function handleMove(moveName: string) {
    const jackHandler = jackMoveHandlers[moveName];
    if (jackHandler && jackHandler.fn) jackHandler.fn();
    if (jackHandler && jackHandler.effect) {
      handleJackEffectAnimation(jackHandler.effect);
    }
    // Only allow snowman to attack if move is not Self Destruct or Fly
    if (jackHealth > 0 && !flyAway && moveName !== 'Self Destruct' && moveName !== 'Fly') {
      const snowmanMoveNames = Object.keys(snowmanMoveHandlers);
      const randomMove = snowmanMoveNames[Math.floor(Math.random() * snowmanMoveNames.length)];
      const snowmanHandler = snowmanMoveHandlers[randomMove];
      if (snowmanHandler && snowmanHandler.fn) {
        snowmanHandler.fn();
        handleSnowmanEffectAnimation(snowmanHandler.effect);
        setLastSnowmanMoveInfo({ name: randomMove, damage: snowmanHandler.damage });
      }
    }
  }

  function handleRestart() {
    setJackHealth(100);
    setSnowmanHealth(100);
    setDialog(null);
    setFlyAway(false);
    setLastSnowmanMoveInfo(null);
    setJackEffects([]);
    setSnowmanEffects([]);  
  }

  return {
    snowmanHealth,
    setSnowmanHealth,
    jackHealth,
    setJackHealth,
    flyAway,
    setFlyAway,
    dialog,
    handleRestart,
    jackEffects,
    snowmanEffects,
    handleJackEffectAnimation,
    handleSnowmanEffectAnimation,
    jacksMoves,
    handleMove,
    lastSnowmanMoveInfo,
  };
}
