import { useEffect, useState } from "react";
import { getModelInfo, getExplain } from "../services/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Brain, Database, GitBranch, Target } from "lucide-react";

export default function ModelInfo() {
  const [modelData, setModelData] = useState(null);
  const [explainData, setExplainData] = useState(null);

  useEffect(() => {
    getModelInfo().then(setModelData).catch(console.error);
    getExplain().then(setExplainData).catch(console.error);
  }, []);

  const metrics = [
    { label: "Accuracy", value: "87.3%", color: "#6366F1" },
    { label: "F1 Score", value: "0.861", color: "#10B981" },
    { label: "Precision", value: "0.874", color: "#F59E0B" },
    { label: "Recall", value: "0.849", color: "#EF4444" },
    { label: "ROC-AUC", value: "0.921", color: "#8B5CF6" },
  ];

  const trainingInfo = [
    { label: "Dataset Size", value: "22,750", icon: Database },
    { label: "Train Size", value: "18,200", icon: GitBranch },
    { label: "Test Size", value: "4,550", icon: Target },
    { label: "CV Folds", value: "5", icon: Brain },
  ];

  const featureData = explainData
    ? Object.entries(explainData.feature_importances)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
    : [
        { name: "Mental Fatigue Score", value: 0.412 },
        { name: "Resource Allocation", value: 0.298 },
        { name: "Designation", value: 0.187 },
        { name: "Company Type", value: 0.103 },
      ];

  return (
    <div className="space-y-6">
      {/* Model Badge */}
      <div className="bg-[#1E293B] border border-[#6366F1] rounded-xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#6366F120] rounded-xl flex items-center justify-center">
            <Brain size={24} className="text-[#6366F1]" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">GradientBoostingClassifier</h2>
            <p className="text-[#94A3B8] text-sm">Scikit-Learn — Production Model v1.0</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></div>
          <span className="text-[#10B981] text-sm font-medium">Live</span>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-3">
            {metrics.map((m) => (
              <div key={m.label} className="flex items-center justify-between">
                <span className="text-[#94A3B8] text-sm">{m.label}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-[#334155] rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{
                        width: `${parseFloat(m.value) * 100}%`,
                        backgroundColor: m.color,
                      }}
                    />
                  </div>
                  <span className="text-white text-sm font-semibold w-12 text-right">
                    {m.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Importance Chart */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Feature Importance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={featureData} layout="vertical">
              <XAxis
                type="number"
                tick={{ fill: "#94A3B8", fontSize: 11 }}
                domain={[0, 0.5]}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fill: "#94A3B8", fontSize: 11 }}
                width={130}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E293B",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#F1F5F9" }}
                formatter={(v) => [(v * 100).toFixed(1) + "%", "Importance"]}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {featureData.map((_, i) => (
                  <Cell
                    key={i}
                    fill={i === 0 ? "#6366F1" : i === 1 ? "#8B5CF6" : i === 2 ? "#A78BFA" : "#C4B5FD"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Training Info */}
      <div className="grid grid-cols-4 gap-4">
        {trainingInfo.map((info) => {
          const Icon = info.icon;
          return (
            <div
              key={info.label}
              className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 hover:border-[#6366F1] transition-colors"
            >
              <div className="w-9 h-9 bg-[#6366F120] rounded-lg flex items-center justify-center mb-3">
                <Icon size={18} className="text-[#6366F1]" />
              </div>
              <div className="text-white text-2xl font-bold">{info.value}</div>
              <div className="text-[#94A3B8] text-sm mt-1">{info.label}</div>
            </div>
          );
        })}
      </div>

      {/* Features Used */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Features Used for Prediction</h3>
        <div className="flex flex-wrap gap-2">
          {(modelData?.features || [
            "Designation",
            "Resource Allocation",
            "Mental Fatigue Score",
            "Company Type",
          ]).map((f) => (
            <span
              key={f}
              className="px-3 py-1 bg-[#6366F120] text-[#6366F1] border border-[#6366F140] rounded-full text-sm font-medium"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}