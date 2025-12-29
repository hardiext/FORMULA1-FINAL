"use client"
import { Engine } from "@/app/page";
import { motion } from "framer-motion";
import { useState } from "react";

const engines: Engine[] = [
  { 
    name: "V8-Recursive Engine", 
    algorithm: "quickSortRecursive",
    image: "/V8Engine.png",
    complexity: "O(n log n)",   
    description: "Versi Rekursif: Menggunakan Call Stack sistem untuk membagi data." ,
  },
  { 
    name: "V10-Iterative Engine", 
    algorithm: "quickSortIterative", 
    image: "/V10Engine.png",
    complexity: "O(n log n)", 
    description: "Versi Iteratif: Menggunakan Stack manual untuk efisiensi memori." 
  },
  // { 
  //   name: "V10-Iterative Engine", 
  //   algorithm: "quickSortIterative", 
  //   image: "/V10Engine.png",
  //   complexity: "O(n log n)", 
  //   description: "Versi Iteratif: Menggunakan Stack manual untuk efisiensi memori." 
  // }
];

export default function EngineSelect({
  title,
  subTitle,
  onSelect
}: {
  title: string;
  subTitle: string;
  onSelect: (engine: Engine) => void;
}) {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col items-center justify-center px-6">
 
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-16 tracking-tight">{title}</h1>
        <p className="text-gray-400 mt-2">{subTitle}</p>
      </div>

      <div className=" w-full max-w-3xl flex items-center justify-center gap-12">
        {engines.map((engine) => (
          <motion.div
            key={engine.name}
            whileHover={{   scale: 1.12,
            boxShadow: "0 0 70px rgba(255,0,60,0.9)" }}
            whileTap={{ scale: 2.00 }}
            onClick={() => onSelect(engine)}
            className="
              relative cursor-pointer
              bg-[#2f4770]
              rounded-3xl
              p-10
              flex flex-col items-center text-center
              shadow-[0_0_40px_rgba(255,0,60,0.6)]
              transition-all duration-300
            "
          >
            <img
              src={engine.image}
              alt={engine.name}
              className="w-36 h-36 object-contain mb-8"
            />

            <h3 className="text-2xl font-bold mb-1">{engine.name}</h3>
            <p className="text-xs text-cyan-400 font-mono mb-6 uppercase tracking-widest">
              {engine.algorithm === "quickSortRecursive" ? "Recursive Version" : "Iterative Version"}
            </p>
            
            <div className="text-2xl font-extrabold mb-3 italic text-white">
              {engine.complexity}
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              {engine.description}
            </p>

            <div className="mt-8 pt-6 border-t border-white/5 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
              Select Implementation
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-12 text-white/20 text-[10px] uppercase tracking-widest font-mono">
        Quick Sort Efficiency Comparison: Iterative vs Recursive
      </p>
    </div>
  ); 
}