"use client"
import { Track } from "@/app/page";
import { motion } from "framer-motion";

const tracks: Track[] = [
  { name: "Short Circuit", image: "/silverstone.jpg", flag: "/UK.jpg",length: 100, description: "Small dataset - Quick race" },
  { name: "City Street",image: "/suzuka.jpg",flag: "/jepang.jpg", length: 1000, description: "Medium dataset" },
  { name: "Grand Prix",image:"/monza.jpg", flag: "/italia.jpg",length: 5000, description: "Large dataset" },
  { name: "Marathon Track", image: "/Spa-Francorchamps.jpg",flag: "/belgium.jpg",length: 10000, description: "Ultimate test" }
];

export default function TrackSelect({
  title,
  subTitle,
  onSelect
}: {
  title: string;
  subTitle: string;
  onSelect: (track: Track) => void;
}) {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white flex flex-col items-center justify-center px-8">
      

      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-16 tracking-tight">{title}</h1>
        <p className="text-gray-400">{subTitle}</p>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-7xl w-full">
        {tracks.map((track) => (
          <motion.div
            key={track.name}
            onClick={() => onSelect(track)}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 40px rgba(0,255,255,0.9)"
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18
            }}
            className="
              relative cursor-pointer
              bg-white text-black
              rounded-3xl
              p-8
              flex flex-col items-center
              shadow-[0_0_25px_rgba(0,255,255,0.6)]
            "
          >
            <img
              src={track.flag}
              alt={track.name}
              className="absolute top-4 right-4 w-6 h-6"
            />

            <h3 className="text-sm font-extrabold tracking-widest">{track.name}</h3>
            <img
              src={track.image}
              alt={track.name}
              className="w-24 h-24 object-contain mb-6"
            />
            
            <div className="text-3xl font-black text-amber-500 my-2">
              {track.length.toLocaleString()}
              <span className="text-xs ml-2 text-gray-400 font-normal uppercase italic">Points</span>
            </div>
            
            <p className="text-sm text-gray-400">
              {track.description}
            </p>
          </motion.div>
        ))}
      </div>

      <p className="mt-12 text-gray-500 text-xs uppercase tracking-widest">
        Select distance to initialize data array
      </p>
    </div>
  );
}