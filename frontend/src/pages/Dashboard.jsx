import { useEffect, useState } from "react";
import { getAnalytics } from "../services/api";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from "recharts";
import { Users, AlertTriangle, Brain, Target } from "lucide-react";

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    getAnalytics().then(setAnalytics).catch(console.error);
  }, []);

  const kpis = [
    {
      label: "Total Analyzed",
      value: "247",
      trend: "+12%",
      icon: Users,
      color: "#6366F1",
      bg: "#6366F120",
    },
    {
      label: "High Risk",
      value: "67",
      trend: "+5%",
      icon: AlertTriangle,
      color: "#EF4444",
      bg: "#EF444420",
    },
    {
      label: "Avg Mental Fatigue",
      value: "6.4/10",
      trend: "-2%",
      icon: Brain,
      color: "#F59E0B",
      bg: "#F59E0B20",
    },
    {
      label: "Model Accuracy",
      value: "87.3%",
      trend: "+1%",
      icon: Target,
      color: "#10B981",
      bg: "#10B98120",
    },
  ];

  const riskData = [
    { name: "Low", value: 42 },
    { name: "Medium", value: 31 },
    { name: "High", value: 27 },
  ];

  const deptData = analytics
    ? Object.entries(analytics.burnout_by_department).map(([name, value]) => ({
        name,
        value,
      }))
    : [
        { name: "Engineering", value: 68 },
        { name: "Marketing", value: 54 },
        { name: "HR", value: 38 },
        { name: "Finance", value: 47 },
        { name: "Operations", value: 61 },
      ];

  const trendData = analytics
    ? analytics.trend_last_7_days.labels.map((label, i) => ({
        day: label,
        predictions: analytics.trend_last_7_days.predictions[i],
      }))
    : [
        { day: "Mon", predictions: 12 },
        { day: "Tue", predictions: 19 },
        { day: "Wed", predictions: 15 },
        { day: "Thu", predictions: 27 },
        { day: "Fri", predictions: 23 },
        { day: "Sat", predictions: 8 },
        { day: "Sun", predictions: 14 },
      ];

  const recentPredictions = [
    { name: "Rahul Sharma", dept: "Engineering", risk: "HIGH", confidence: 84.2, time: "2 mins ago" },
    { name: "Priya Patel", dept: "Marketing", risk: "MEDIUM", confidence: 61.5, time: "15 mins ago" },
    { name: "Amit Kumar", dept: "HR", risk: "LOW", confidence: 91.3, time: "1 hr ago" },
    { name: "Sneha Reddy", dept: "Finance", risk: "HIGH", confidence: 78.9, time: "2 hrs ago" },
    { name: "Karan Singh", dept: "Operations", risk: "MEDIUM", confidence: 55.2, time: "3 hrs ago" },
  ];

  const riskBadge = (risk) => {
    const colors = {
      HIGH: "bg-[#EF444420] text-[#EF4444]",
      MEDIUM: "bg-[#F59E0B20] text-[#F59E0B]",
      LOW: "bg-[#10B98120] text-[#10B981]",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[risk]}`}>
        {risk}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 hover:border-[#6366F1] transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#94A3B8] text-sm">{kpi.label}</span>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: kpi.bg }}
                >
                  <Icon size={18} style={{ color: kpi.color }} />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-white text-2xl font-bold">{kpi.value}</span>
                <span
                  className={`text-xs font-medium ${
                    kpi.trend.startsWith("+") ? "text-[#10B981]" : "text-[#EF4444]"
                  }`}
                >
                  {kpi.trend}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Donut Chart */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={riskData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {riskData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#1E293B", border: "1px solid #334155", borderRadius: "8px" }}
                labelStyle={{ color: "#F1F5F9" }}
              />
              <Legend
                formatter={(value) => (
                  <span style={{ color: "#94A3B8", fontSize: "12px" }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Burnout Rate by Department</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptData} layout="vertical">
              <XAxis type="number" tick={{ fill: "#94A3B8", fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fill: "#94A3B8", fontSize: 12 }} width={80} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1E293B", border: "1px solid #334155", borderRadius: "8px" }}
                labelStyle={{ color: "#F1F5F9" }}
              />
              <Bar dataKey="value" fill="#6366F1" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Prediction Trend — Last 7 Days</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendData}>
            <XAxis dataKey="day" tick={{ fill: "#94A3B8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: "#1E293B", border: "1px solid #334155", borderRadius: "8px" }}
              labelStyle={{ color: "#F1F5F9" }}
            />
            <Line
              type="monotone"
              dataKey="predictions"
              stroke="#6366F1"
              strokeWidth={2}
              dot={{ fill: "#6366F1", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Predictions Table */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Recent Predictions</h3>
        <table className="w-full">
          <thead>
            <tr className="text-[#94A3B8] text-sm border-b border-[#334155]">
              <th className="text-left pb-3">Employee</th>
              <th className="text-left pb-3">Department</th>
              <th className="text-left pb-3">Risk Level</th>
              <th className="text-left pb-3">Confidence</th>
              <th className="text-left pb-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {recentPredictions.map((row, i) => (
              <tr
                key={i}
                className="border-b border-[#334155] hover:bg-[#0F172A] transition-colors"
              >
                <td className="py-3 text-white text-sm">{row.name}</td>
                <td className="py-3 text-[#94A3B8] text-sm">{row.dept}</td>
                <td className="py-3">{riskBadge(row.risk)}</td>
                <td className="py-3 text-[#94A3B8] text-sm">{row.confidence}%</td>
                <td className="py-3 text-[#475569] text-sm">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}