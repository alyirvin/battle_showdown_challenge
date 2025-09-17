"use client";
import Image from "next/image";
import Aang from "../../public/Avatar_Aang.png";
import Zuko from "../../public/zuko.webp";
import React, { useState  } from "react";

export default function Home() {

  const [zukoHealth, setZukoHealth] = useState(100);
  const [aangHealth, setAangHealth] = useState(100);
  const [showFire, setFire] = useState(false);
  const[zukoFire, setZukoFire] = useState(false);
  const [showWater, setWater] = useState(false);
  const [showEarth, setEarth] = useState(false);
  const [showAir, setAir] = useState(false);
  const [showPlayAgain, setShowPlayAgain] = useState(false);

  const battleText = () => {
    if (aangHealth <= 0 && zukoHealth <= 0) return "Tie!"
    if (aangHealth <= 0) return "Zuko Wins!";
    if (zukoHealth <= 0) return "Aang Wins!";
    return "Aang vs Zuko"
  }
  function playAgain() {
    setAangHealth(100);
    setZukoHealth(100);
    setShowPlayAgain(false);
  }

  function zukoAttack() {
    setZukoFire(true);
    setAangHealth(aangHealth - 10);
  }

  function airAttack() {
    if (aangHealth > 0 && zukoHealth >0) //aang and zuko is alive
    {
      setAir(true);
      setZukoHealth(zukoHealth - 20);
    }
    if (zukoHealth-20 > 0) {
      setTimeout(() => {
      zukoAttack();}, 1500);
    }
    if (aangHealth-10 <=0 || zukoHealth-20 <= 0) {
      setShowPlayAgain(true);
    }
  }

  function waterAttack() {
    if (aangHealth > 0 && zukoHealth >0) //aang is alive
    {
      setWater(true);
      setZukoHealth(zukoHealth - 15);
    }
    if (zukoHealth-15 > 0) {
      setTimeout(() => {
      zukoAttack();}, 1500);
    }
    if (aangHealth-10 <=0 || zukoHealth-15 <= 0) {
      setShowPlayAgain(true);
    }
  }

  function earthAttack() {
    if (aangHealth > 0 && zukoHealth >0) //aang is alive
    {
      setEarth(true);
      setZukoHealth(zukoHealth - 10);
    }
    if (zukoHealth-10 > 0) {
      setTimeout(() => {
      zukoAttack();}, 1500);
    }
    if (aangHealth-10 <=0 || zukoHealth-10 <= 0) {
      setShowPlayAgain(true);
    }
  }

  function fireAttack() {
    if (aangHealth > 0 && zukoHealth >0) //aang is alive
    {
      setFire(true);
      setZukoHealth(zukoHealth - 5);
    }
    if (zukoHealth-5 > 0) {
      setTimeout(() => {
      zukoAttack();}, 1500);
    }
    if (aangHealth-10 <=0 || zukoHealth-5 <= 0) {
      setShowPlayAgain(true);
    }
  }
    

  return (
    <div>
      <div className="flex flex-row items-end justify-center h-screen">
        <div className="flex flex-col items-center justify-center h-[50%]">
            <button className="mt-2 pl-4 pr-4 pt-2 pb-2 rounded border border-gray-300 hover:bg-yellow-500" 
            onClick={airAttack}>Air Attack (-20)</button>
            <button className="mt-2 pl-4 pr-4 pt-2 pb-2 rounded border border-gray-300 hover:bg-blue-500" 
            onClick={waterAttack}>Water Attack (-15)</button>
            <button className="mt-2 pl-4 pr-4 pt-2 pb-2 rounded border border-gray-300 hover:bg-green-500" 
            onClick={earthAttack}>Earth Attack (-10)</button>
            <button className="mt-2 pl-4 pr-4 pt-2 pb-2 rounded border border-gray-300 hover:bg-red-500" 
            onClick={fireAttack}>Fire Attack (-5)</button>
        </div>
        <div className="flex justify-center  flex-col items-center text-xl">
          <Image src={Aang} alt="aang" width={300} height={300} />
          <div id="aangHealth" className="font-bold mt-4 mb-2">{aangHealth} Health</div>
          
        </div>
        <div className="flex flex-col items-start justify-center h-screen" >
          <div className="w-full flex flex-col items-center justify-center h-[15vh]">
            <h1 className="text-3xl font-bold text-center">{battleText()}</h1>
            {showPlayAgain ? (
            <button className="mt-2 pl-4 pr-4 pt-2 pb-2 rounded border border-gray-300 hover:bg-green-500" 
            onClick={playAgain}>Play Again </button>) : null}
          </div>
          <div className=" w-full relative items-start justify-center">
          {zukoFire && (<img
            src="fireball.png"
            className="fireball"
            onAnimationEnd={() => setZukoFire(false)}
            />
          )}

          {showFire && (<img
            src="fireballR.png"
            className="fireballR"
            onAnimationEnd={() => setFire(false)}
            />
          )}

          {showEarth && (<img
            src="rock.png"
            className="rock"
            onAnimationEnd={() => setEarth(false)}
            />
          )}

          {showWater && (<img
            src="water.png"
            className="water"
            onAnimationEnd={() => setWater(false)}
            />
          )}

          {showAir && (<img
            src="air.png"
            className="air"
            onAnimationEnd={() => setAir(false)}
            />
          )}
          </div>
        </div>
        <div className=" flex justify-center  flex-col items-center text-xl">
          <Image src={Zuko} alt="zuko" width={200} height={200} />
          <div id="zukoHealth" className="font-bold mt-4 mb-2">{zukoHealth} Health</div>
        </div>
      </div>
    </div>
  );
}