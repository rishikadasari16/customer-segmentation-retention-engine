import type { ReactElement } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts";
import { revenueTrend, segments, retentionTrend, rfmDistribution } from "@/data/demo";

export function RevenueChart({ period = "6" }: { period?: string }): ReactElement {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={revenueTrend.slice(-Number(period))}
          margin={{ top: 20, right: 8, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.2} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            dy={12}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
            tickFormatter={(value: number) => `$${String(value / 1000)}k`}
            width={48}
          />
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              borderColor: "var(--border)",
              borderRadius: 6,
            }}
            formatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Area
            isAnimationActive={false}
            type="monotone"
            dataKey="previous"
            name="Previous period"
            stroke="var(--chart-4)"
            strokeDasharray="5 5"
            fill="transparent"
            strokeWidth={1.5}
          />
          <Area
            isAnimationActive={false}
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="var(--primary)"
            fill="url(#revenue-fill)"
            strokeWidth={2.5}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
export function SegmentChart(): ReactElement {
  return (
    <div className="segment-donut">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            isAnimationActive={false}
            data={segments}
            dataKey="count"
            nameKey="name"
            innerRadius={73}
            outerRadius={96}
            paddingAngle={3}
            stroke="var(--card)"
            startAngle={90}
            endAngle={-270}
          >
            {segments.map((segment) => (
              <Cell key={segment.name} fill={segment.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              borderColor: "var(--border)",
              borderRadius: 6,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="donut-label">
        <strong className="text-2xl font-semibold">12,400</strong>
        <span className="mt-1 text-xs text-muted-foreground">Total customers</span>
      </div>
    </div>
  );
}
export function RetentionChart({ period = "6" }: { period?: string }): ReactElement {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={retentionTrend.slice(-Number(period))}
          margin={{ top: 20, right: 15, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <YAxis
            domain={[60, 100]}
            unit="%"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <Tooltip contentStyle={{ background: "var(--popover)", borderColor: "var(--border)" }} />
          <Line
            isAnimationActive={false}
            type="monotone"
            dataKey="rate"
            name="Retention %"
            stroke="var(--primary)"
            strokeWidth={3}
            dot={{ fill: "var(--primary)", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
export function RfmChart(): ReactElement {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rfmDistribution}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
          <XAxis
            dataKey="score"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)" }}
            contentStyle={{ background: "var(--popover)", borderColor: "var(--border)" }}
          />
          <Bar
            isAnimationActive={false}
            dataKey="customers"
            name="Customers"
            fill="var(--primary)"
            radius={[4, 4, 0, 0]}
            maxBarSize={50}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ValueChart(): ReactElement {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={segments} layout="vertical" margin={{ left: 15, right: 20 }}>
          <CartesianGrid horizontal={false} stroke="var(--border)" />
          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
            tickFormatter={(value: number) => `$${String(value / 1000)}k`}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={105}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)" }}
            contentStyle={{ background: "var(--popover)", borderColor: "var(--border)" }}
          />
          <Bar
            dataKey="revenue"
            name="Revenue contribution"
            isAnimationActive={false}
            fill="var(--primary)"
            radius={[0, 4, 4, 0]}
            maxBarSize={20}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
