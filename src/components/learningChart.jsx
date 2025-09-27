import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const LearningChart = () => {
  const data = [
    { name: "0", value: 1 },
    { name: "2", value: 2 },
    { name: "4", value: 2 },
    { name: "6", value: 4 },
    { name: "8", value: 5 },
    { name: "10", value: 6 },
    { name: "12", value: 9 },
  ];

  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Learning Pace</h3>
        <p className="text-sm text-gray-600">Modules completed over time</p>
      </div>

      <div className="relative w-full flex-1">
        <ResponsiveContainer width="100%" height="100%" minHeight={240}>
          <AreaChart data={data} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#111827" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#111827" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip cursor={{ stroke: "#94a3b8", strokeDasharray: "4 2" }} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#111827"
              strokeWidth={2}
              fill="url(#colorFill)"
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
