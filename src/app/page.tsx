"use client"
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CarSelect from "./components/organsims/carSelect";
import EngineSelect from "./components/organsims/engineSelect";
import TrackSelect from "./components/organsims/trackSelec";
import Race from "./components/organsims/raceResult";
import ExecutionChart from "./components/molecules/resultChart";
import GrowthChart from "./components/molecules/growCahart";

export type Car = {
  name: string;
  image: string;
};

export type Engine = {
  algorithm: string;
  description: string;
  name: string;
  complexity: string;
  image: string
};

export type Track = {
  name: string;
  length: number;
  description: string;
};

const App = () => {
  const [step, setStep] = useState(1);
  const [playerCar, setPlayerCar] = useState<Car | null>(null);
  const [enemyCar, setEnemyCar] = useState<Car | null>(null);
  const [engine, setEngine] = useState<Engine | null>(null);
  const [enemyEngine, setEnemyEngine] = useState<Engine | null>(null);
  const [track, setTrack] = useState<Track | null>(null);
  const [selectedCarAnimating, setSelectedCarAnimating] = useState(false);
  const [selectedCarData, setSelectedCarData] = useState<Car | null>(null);

  const [raceResults, setRaceResults] = useState<{
    playerTime: number;
    enemyTime: number;
    winner: string;
    dataSize: number;
    comparisons: { player: number; enemy: number };
    swaps: { player: number; enemy: number };
    operations: { player: number; enemy: number };
  } | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.src = "/f1.mp3";
    audioRef.current.preload = "auto";
    audioRef.current.volume = 0.9;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playF1Sound = () => {
    if (!audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        document.addEventListener('click', () => audioRef.current?.play(), { once: true });
      });
      setTimeout(() => {
        if (audioRef.current) startFadeOut(audioRef.current, 0.9, 0, 700);
      }, 2500);
    } catch (error) { console.log(error); }
  };

  const startFadeOut = (audio: HTMLAudioElement, startVolume: number, endVolume: number, duration: number) => {
    const interval = 50;
    const steps = duration / interval;
    const stepVolume = (startVolume - endVolume) / steps;
    let currentStep = 0;
    const fadeInterval = setInterval(() => {
      if (currentStep >= steps) {
        audio.pause();
        audio.volume = startVolume;
        clearInterval(fadeInterval);
        return;
      }
      audio.volume = Math.max(0, audio.volume - stepVolume);
      currentStep++;
    }, interval);
  };

  const partition = (arr: number[], low: number, high: number, stats: any) => {
    const randomIndex = Math.floor(Math.random() * (high - low + 1)) + low;
    [arr[randomIndex], arr[high]] = [arr[high], arr[randomIndex]];
    stats.swaps++;

    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      stats.comparisons++;
      if (arr[j] <= pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          stats.swaps++;
        }
      }
    }

    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      stats.swaps++;
    }

    return i + 1;
  };

  const quickSortRecursive = (arr: number[]) => {
    let stats = {
      comparisons: 0,
      swaps: 0,
      operations: 0,
      recursiveCalls: 0
    };

    const sort = (array: number[], low: number, high: number) => {
      stats.recursiveCalls++;
      if (low < high) {
        const pi = partition(array, low, high, stats);
        sort(array, low, pi - 1);
        sort(array, pi + 1, high);
      }
    };

    const start = performance.now();
    sort(arr, 0, arr.length - 1);
    const end = performance.now();

    stats.operations = stats.comparisons + stats.swaps;
    return { time: end - start, ...stats };
  };
  const quickSortIterative = (arr: number[]) => {
    let stats = {
      comparisons: 0,
      swaps: 0,
      operations: 0,
      stackOperations: 0
    };

    const stack: { low: number; high: number }[] = [];

    stack.push({ low: 0, high: arr.length - 1 });
    stats.stackOperations++;

    const start = performance.now();

    while (stack.length > 0) {
      const { low, high } = stack.pop()!;
      stats.stackOperations++;

      if (low < high) {
        const pi = partition(arr, low, high, stats);


        if (pi + 1 < high) {
          stack.push({ low: pi + 1, high });
          stats.stackOperations++;
        }

        if (low < pi - 1) {
          stack.push({ low, high: pi - 1 });
          stats.stackOperations++;
        }

        
      }
    }

    const end = performance.now();
    stats.operations = stats.comparisons + stats.swaps;
    return { time: end - start, ...stats };
  };

  const runAlgorithm = (arr: number[], algorithm: string) => {
    const arrayCopy = JSON.parse(JSON.stringify(arr));

    if (algorithm === "quickSortRecursive") {
      return quickSortRecursive(arrayCopy);
    } else {
      return quickSortIterative(arrayCopy);
    }
  };

  const simulateRace = (track: Track, pEngine: Engine, eEngine: Engine) => {
    const dataSize = track.length;

    const rawData = Array.from({ length: dataSize }, () =>
      Math.floor(Math.random() * 10000)
    );

    const runStableTest = (algoName: string) => {
      const WARMUP_ITERATIONS = 3;
      const MEASURE_ITERATIONS = 7;
      const TOTAL_ITERATIONS = WARMUP_ITERATIONS + MEASURE_ITERATIONS;

      let totalTime = 0;
      let totalComparisons = 0;
      let totalSwaps = 0;
      let totalOperations = 0;

      for (let i = 0; i < TOTAL_ITERATIONS; i++) {

        const copy = [...rawData];
        const result = runAlgorithm(copy, algoName);

        if (i >= WARMUP_ITERATIONS) {
          totalTime += result.time;
          totalComparisons += result.comparisons;
          totalSwaps += result.swaps;
          totalOperations += result.operations;
        }
      }

      return {
        time: totalTime / MEASURE_ITERATIONS,
        comparisons: Math.round(totalComparisons / MEASURE_ITERATIONS),
        swaps: Math.round(totalSwaps / MEASURE_ITERATIONS),
        operations: Math.round(totalOperations / MEASURE_ITERATIONS)
      };
    };

    const playerResult = runStableTest(pEngine.algorithm);
    const enemyResult = runStableTest(eEngine.algorithm);

    setRaceResults({
      playerTime: playerResult.time,
      enemyTime: enemyResult.time,
      winner: playerResult.time < enemyResult.time ? "PLAYER" : "ENEMY",
      dataSize,
      comparisons: {
        player: playerResult.comparisons,
        enemy: enemyResult.comparisons
      },
      swaps: {
        player: playerResult.swaps,
        enemy: enemyResult.swaps
      },
      operations: {
        player: playerResult.operations,
        enemy: enemyResult.operations
      }
    });
  };


  const handleCarSelect = (car: Car) => {
    setSelectedCarData(car);
    setSelectedCarAnimating(true);
    playF1Sound();
    setTimeout(() => {
      setPlayerCar(car);
      setSelectedCarAnimating(false);
      setStep(2);
    }, 1200);
  };

  const handleEnemySelect = (car: Car) => {
    setEnemyCar(car);
    setStep(3);
  };

  const handleEngineSelect = (selectedEngine: Engine) => {
    setEngine(selectedEngine);
    setStep(4);
  };

  const handleEnemyEngineSelect = (selectedEngine: Engine) => {
    setEnemyEngine(selectedEngine);
    setStep(5);
  };

  const handleTrackSelect = (selectedTrack: Track) => {
    setTrack(selectedTrack);
    if (engine && enemyEngine) {
      simulateRace(selectedTrack, engine, enemyEngine);
      setStep(6);
    }
  };

  const resetRace = () => {
    setRaceResults(null);
    setStep(1);
    setPlayerCar(null);
    setEnemyCar(null);
    setEngine(null);
    setEnemyEngine(null);
    setTrack(null);
  };

  return (
    <div className="bg-[#171819] min-h-screen relative overflow-hidden">
      <AnimatePresence>
        {selectedCarAnimating && selectedCarData && (
          <motion.div key="car-animation" className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none" exit={{ opacity: 0 }}>
            <motion.div className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
            <motion.div className="relative z-10" animate={{ x: "-100vw", scale: 0.8, rotate: -5 }} transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}>
              <img src={selectedCarData.image} alt={selectedCarData.name} className="h-56 w-72 object-contain filter drop-shadow-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen">
        {step === 1 && <CarSelect title="Player 1: Pick Car" subTitle="GPS Data Points Simulation" onSelect={handleCarSelect} isAnimating={selectedCarAnimating} />}

        {step === 2 && (
          <motion.div className="p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <CarSelect subTitle="Select rival for comparison" title="Player 2: Choose Rival" onSelect={handleEnemySelect} />
          </motion.div>
        )}

        {step === 3 && (
          <motion.div className="p-0" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
            <EngineSelect title="Select Your Logic" subTitle="Iterative vs Recursive Analysis" onSelect={handleEngineSelect} />
          </motion.div>
        )}

        {step === 4 && (
          <motion.div className="p-0" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
            <EngineSelect title="Select Rival Logic" subTitle="Compare with different implementation" onSelect={handleEnemyEngineSelect} />
          </motion.div>
        )}

        {step === 5 && (
          <motion.div className="p-0" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <TrackSelect subTitle="Determine data input size (n)" title="Select Track Length" onSelect={handleTrackSelect} />
          </motion.div>
        )}

        {step === 6 && raceResults && playerCar && enemyCar && engine && enemyEngine && track && (
          <motion.div className="p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Race
              playerCar={playerCar} enemyCar={enemyCar}
              engine={engine} enemyEngine={enemyEngine}
              track={track} results={raceResults} onRestart={resetRace}
            />
           
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                <ExecutionChart
                  playerTime={raceResults.playerTime}
                  enemyTime={raceResults.enemyTime}
                />

                <GrowthChart
                  playerTime={raceResults.playerTime}
                  enemyTime={raceResults.enemyTime}
                />
              </div>
          </motion.div>
        )}

        <div className="absolute bottom-0 -left-8 z-0 opacity-20 pointer-events-none"><img src="/dot.png" alt="dot" width={200} /></div>
        <div className="absolute top-0 -right-20 z-0 opacity-20 pointer-events-none"><img src="/dot.png" alt="dot" width={200} /></div>
      </div>
    </div>
  );
};

export default App;