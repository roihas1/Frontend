import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BestOf7ChartPoint } from "../../../../types/guessStats";

interface BestOf7BarChartProps {
  data: BestOf7ChartPoint[];
}

// Same team colors as the Team Winner pie chart.
const SIDE_COLORS: Record<1 | 2, string> = { 1: "#1D428A", 2: "#C8102E" };
const DEFAULT_COLOR = "#1D428A";

const BestOf7BarChart: React.FC<BestOf7BarChartProps> = ({ data }) => {
  if (data.length === 0) {
    return <p className="text-sm text-gray-500">No Best-of-7 votes available.</p>;
  }

  const teams = ([1, 2] as const)
    .map((side) => ({ side, team: data.find((point) => point.side === side)?.team }))
    .filter((entry): entry is { side: 1 | 2; team: string } => Boolean(entry.team));

  return (
    <div className="w-full">
      {teams.length > 0 && (
        <div className="flex flex-wrap justify-between gap-2 mb-2 text-xs font-semibold">
          {teams.map(({ side, team }) => (
            <span key={side} className="flex items-center gap-1.5">
              <span
                className="inline-block w-3 h-3 rounded-sm"
                style={{ backgroundColor: SIDE_COLORS[side] }}
              />
              {team}
            </span>
          ))}
        </div>
      )}
      <div className="w-full h-72">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="key" tickFormatter={(_, index) => data[index]?.games ?? ""} />
            <YAxis allowDecimals={false} />
            <Tooltip
              labelFormatter={(_, payload) => {
                const point = payload?.[0]?.payload as BestOf7ChartPoint | undefined;
                if (!point) return "";
                return point.team
                  ? `${point.team} in ${point.games}`
                  : `${point.games} games`;
              }}
              formatter={(value) => [value, "Picks"]}
            />
            <Bar dataKey="votes" radius={[8, 8, 0, 0]}>
              {data.map((point) => (
                <Cell
                  key={point.key}
                  fill={point.side ? SIDE_COLORS[point.side] : DEFAULT_COLOR}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BestOf7BarChart;
