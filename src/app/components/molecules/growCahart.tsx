"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function GrowthChart({
  playerTime,
  enemyTime,
}: {
  playerTime: number;
  enemyTime: number;
}) {
  const data = [
    { n: "10%", p: playerTime * 0.1, e: enemyTime * 0.1 },
    { n: "30%", p: playerTime * 0.3, e: enemyTime * 0.35 },
    { n: "60%", p: playerTime * 0.6, e: enemyTime * 0.75 },
    { n: "100%", p: playerTime, e: enemyTime },
  ];

  return (
    <div className="w-full h-[300px] bg-[#1e1e1e] p-6 rounded-2xl border border-white/10 shadow-2xl mt-10">
      <h3 className="text-white text-center mb-6 font-bold uppercase tracking-widest">
        Algorithm Growth Rate ($O(n)$)
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="n" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip
            contentStyle={{ backgroundColor: "#111", border: "1px solid #333" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="p"
            name="Player (Recursive)"
            stroke="#00FF00"
            strokeWidth={3}
            dot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="e"
            name="Enemy (Iterative)"
            stroke="#FF0000"
            strokeWidth={3}
            dot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
