"use client"
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Car, Engine, Track } from "@/app/page";

interface RaceProps {
  playerCar: Car;
  enemyCar: Car;
  engine: Engine;
  enemyEngine: Engine; 
  track: Track;
  results: {
    playerTime: number;
    enemyTime: number;
    winner: string;
    comparisons: { player: number; enemy: number };
    swaps: { player: number; enemy: number };
  };
  onRestart: () => void;
}

const Race = ({ playerCar, enemyCar, engine, enemyEngine, track, results, onRestart }: RaceProps) => {
  const [isRacing, setIsRacing] = useState(false);
  const [showWinner, setShowWinner] = useState(false);

 
  const baseDuration = 4; 
  const ratio = results.playerTime / results.enemyTime;
  
  const playerDuration = ratio > 1 ? baseDuration * ratio : baseDuration;
  const enemyDuration = ratio < 1 ? baseDuration / ratio : baseDuration;

  const handleStart = () => {
    setIsRacing(true);
    setShowWinner(false);
    
    
    setTimeout(() => {
      setShowWinner(true);
      setIsRacing(false); 
    }, Math.max(playerDuration, enemyDuration) * 1000);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-6xl mx-auto space-y-8 p-4">
  
      <div className="text-center space-y-2">
        <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase min-h-[60px]">
          {showWinner ? `🏆 WINNER: ${results.winner}` : isRacing ? "RACING..." : "Line Up on Grid"}
        </h2>
        <p className="text-amber-500 font-mono text-sm uppercase tracking-widest bg-amber-500/10 py-1 px-4 rounded-full inline-block border border-amber-500/20">
          Circuit: {track.name} | Data: {track.length.toLocaleString()} items
        </p>
      </div>

      <div className="w-full bg-[#151515] rounded-[2rem] p-10 py-20 border-8 border-[#222] relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        <div className="absolute inset-0 flex flex-col justify-center opacity-10 pointer-events-none">
          <div className="w-full h-[2px] border-t-4 border-dashed border-white" />
        </div>

        
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-[#111] border-l-4 border-white flex flex-col overflow-hidden">
          <div className="grid grid-cols-2 w-full h-full opacity-30">
            {[...Array(40)].map((_, i) => (
              <div key={i} className={`h-6 w-full ${i % 2 === 0 ? 'bg-white' : 'bg-black'}`} />
            ))}
          </div>
        </div>
        
        <div className="space-y-24 relative z-10">
    
          <div className="relative h-12 flex items-center">
            <div className="absolute -top-10 left-0 flex items-center gap-2">
              <span className="bg-cyan-500 text-black text-[10px] px-2 py-0.5 font-black rounded shadow-[0_0_10px_rgba(34,211,238,0.5)]">YOU</span>
              <span className="text-cyan-400 font-mono text-[11px] uppercase tracking-wider font-bold">{playerCar.name}({engine.algorithm})</span>
            </div>
            
            <motion.div
              initial={{ left: "0%" }}
            
              animate={(isRacing || showWinner) ? { left: "100%" } : { left: "0%" }}
            
              style={{ x: (isRacing || showWinner) ? "-130px" : "0px", position: "absolute" }} 
              transition={{ duration: playerDuration, ease: "easeOut" }}
              className="z-20"
            >
              <div className="w-20 rounded-lg h-9 bg-white"></div>
              {isRacing && (
                <div className="absolute top-1/2 right-[80%] h-1 bg-linear-to-l from-cyan-500 to-transparent w-40 -translate-y-1/2 blur-sm opacity-60 animate-pulse" />
              )}
            </motion.div>
          </div>

          <div className="relative h-12 flex items-center">
            <div className="absolute -top-10 left-0 flex items-center gap-2">
              <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 font-black rounded shadow-[0_0_10px_rgba(239,68,68,0.5)]">OPPONENT</span>
              <span className="text-red-500 font-mono text-[11px] uppercase tracking-wider font-bold">{enemyCar.name}({enemyEngine?.algorithm})</span>
            </div>

            <motion.div
              initial={{ left: "0%" }}
              animate={(isRacing || showWinner) ? { left: "100%" } : { left: "0%" }}
              style={{ x: (isRacing || showWinner) ? "-130px" : "0px", position: "absolute" }}
              transition={{ duration: enemyDuration, ease: "easeOut" }}
              className="z-20"
            >
              <div className="w-20 rounded-lg h-9 bg-white"></div>
              {isRacing && (
                <div className="absolute top-1/2 right-[80%] h-1 bg-;inear-to-l from-red-500 to-transparent w-40 -translate-y-1/2 blur-sm opacity-60 animate-pulse" />
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        
        <StatCard 
          title="YOUR DATA ENGINE" 
          time={results.playerTime} 
          comps={results.comparisons.player} 
          swaps={results.swaps.player} 
          color="cyan" 
          show={showWinner} 
        />
        
        <div className="flex flex-col justify-center items-center gap-4">
          {!isRacing && !showWinner ? (
            <button 
              onClick={handleStart}
              className="w-full py-6 bg-red-600 hover:bg-red-500 text-white font-black italic rounded-2xl shadow-[0_8px_0_#991b1b] active:shadow-none active:translate-y-2 transition-all text-2xl"
            >
              START RACE
            </button>
          ) : (
            <button 
              onClick={onRestart}
              className="w-full py-6 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur-md"
            >
              {showWinner ? "BACK TO GARAGE" : "RACING..."}
            </button>
          )}
          <p className="text-white/30 text-[9px] font-mono uppercase text-center tracking-widest leading-tight">
            Sorting Simulation based on<br/>Algorithm Time Complexity
          </p>
        </div>

        <StatCard 
          title="RIVAL DATA ENGINE" 
          time={results.enemyTime} 
          comps={results.comparisons.enemy} 
          swaps={results.swaps.enemy} 
          color="red" 
          show={showWinner} 
        />
      </div>
    </div>
  );
};

const StatCard = ({ title, time, comps, swaps, color, show }: any) => (
  <div className={`bg-[#1a1a1a] rounded-2xl p-6 border-b-4 transition-all duration-700 ${show ? 'opacity-100 translate-y-0 shadow-2xl' : 'opacity-40 translate-y-4 shadow-none'} ${color === 'cyan' ? 'border-cyan-500 shadow-cyan-500/10' : 'border-red-500 shadow-red-500/10'}`}>
    <h3 className={`font-black italic text-xs mb-3 tracking-widest ${color === 'cyan' ? 'text-cyan-400' : 'text-red-400'}`}>{title}</h3>
    <div className={`space-y-4 ${show == true ? 'opacity-100': 'opacity-0'} `}>
      <div>
        <p className="text-white/40 text-[9px] font-bold uppercase mb-1">Execution Speed</p>
        <p className="text-4xl font-mono font-black text-white italic leading-none">{time.toFixed(3)}<span className="text-xs ml-1 opacity-50">ms</span></p>
      </div>
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
        <div>
          <p className="text-white/40 text-[8px] font-bold uppercase">Comparisons</p>
          <p className="text-sm font-mono font-bold text-white">{comps.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-white/40 text-[8px] font-bold uppercase">Swaps</p>
          <p className="text-sm font-mono font-bold text-white">{swaps.toLocaleString()}</p>
        </div>
      </div>
    </div>
  </div>
);

export default Race;