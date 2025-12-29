"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function ExecutionChart({
  playerTime,
  enemyTime,
}: {
  playerTime: number;
  enemyTime: number;
}) {
  const data = [
    { name: "Player (Recursive)", time: playerTime },
    { name: "Enemy (Iterative)", time: enemyTime },
  ];

  return (
    <div className="w-full h-[300px] bg-[#1e1e1e] p-6 rounded-2xl border border-white/10 shadow-2xl mt-10">
      <h3 className="text-white text-center mb-6 font-bold tracking-widest uppercase">
        Execution Time Comparison (ms)
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="name" stroke="#888" fontSize={12} />
          <YAxis stroke="#888" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#111",
              border: "1px solid #333",
              borderRadius: "8px",
            }}
            itemStyle={{ color: "#fff" }}
          />
          <Bar dataKey="time" radius={[10, 10, 0, 0]} barSize={60}>
            <Cell fill="#00FF00" /> {/* Warna Hijau buat Player */}
            <Cell fill="#FF0000" /> {/* Warna Merah buat Enemy */}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
