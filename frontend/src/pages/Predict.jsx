import { useState } from "react";
import { predictBurnout } from "../services/api";
import { AlertTriangle, CheckCircle, AlertCircle, ChevronRight, ChevronLeft } from "lucide-react";

function RiskGauge({ confidence, riskLevel }) {
  const color = riskLevel === "HIGH" ? "#EF4444" : riskLevel === "MEDIUM" ? "#F59E0B" : "#10B981";
  const angle = (confidence / 100) * 180;
  const rad = ((angle - 90) * Math.PI) / 180;
  const x = 100 + 80 * Math.cos(rad);
  const y = 100 + 80 * Math.sin(rad);

  return (
    <div className="flex flex-col items-center">
      <svg width="200" height="110" viewBox="0 0 200 110">
        {/* Background arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#334155"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Colored arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${(confidence / 100) * 251} 251`}
          style={{ transition: "stroke-dasharray 1.5s ease" }}
        />
        {/* Needle */}
        <line
          x1="100"
          y1="100"
          x2={x}
          y2={y}
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="100" cy="100" r="5" fill={color} />
        {/* Labels */}
        <text x="18" y="115" fill="#94A3B8" fontSize="10">0%</text>
        <text x="170" y="115" fill="#94A3B8" fontSize="10">100%</text>
      </svg>
      <span className="text-4xl font-bold mt-2" style={{ color }}>
        {confidence}%
      </span>
      <span className="text-[#94A3B8] text-sm mt-1">Confidence Score</span>
    </div>
  );
}

export default function Predict() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [form, setForm] = useState({
    employeeName: "",
    department: "Engineering",
    Designation: 3,
    companyType: "Product",
    "Resource Allocation": 5,
    "Mental Fatigue Score": 5,
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        Designation: form.Designation,
        "Resource Allocation": form["Resource Allocation"],
        "Mental Fatigue Score": form["Mental Fatigue Score"],
        "Company Type": form.companyType === "Product" ? 0 : 1,
      };
      const data = await predictBurnout(payload);
      setResult({ ...data, employeeName: form.employeeName, department: form.department });
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const riskColors = {
    HIGH: { text: "text-[#EF4444]", bg: "bg-[#EF444420]", border: "border-[#EF4444]", icon: AlertTriangle },
    MEDIUM: { text: "text-[#F59E0B]", bg: "bg-[#F59E0B20]", border: "border-[#F59E0B]", icon: AlertCircle },
    LOW: { text: "text-[#10B981]", bg: "bg-[#10B98120]", border: "border-[#10B981]", icon: CheckCircle },
  };

  if (result) {
    const rc = riskColors[result.risk_level];
    const Icon = rc.icon;
    return (
      <div className="max-w-2xl mx-auto space-y-4 animate-fade-in">
        {/* Risk Level Card */}
        <div className={`bg-[#1E293B] border ${rc.border} rounded-xl p-6 text-center`}>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${rc.bg} ${rc.text} font-bold text-lg mb-4`}>
            <Icon size={20} />
            {result.risk_level} RISK
          </div>
          <p className="text-[#94A3B8] mb-6">
            {result.employeeName} — {result.department}
          </p>
          <RiskGauge confidence={result.confidence} riskLevel={result.risk_level} />
        </div>

        {/* Top Factors */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Top Contributing Factors</h3>
          <div className="space-y-3">
            {result.top_factors.map((f, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[#94A3B8]">{f.feature}</span>
                  <span className="text-white">{(f.importance * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-[#334155] rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-[#6366F1]"
                    style={{ width: `${f.importance * 100}%`, transition: "width 1s ease" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">AI Recommendations</h3>
          <div className="space-y-3">
            {result.recommendations.map((rec, i) => (
              <div key={i} className="flex gap-3 text-sm text-[#94A3B8] bg-[#0F172A] rounded-lg p-3">
                {rec}
              </div>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={() => { setResult(null); setStep(1); }}
          className="w-full py-3 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-xl font-semibold transition-colors"
        >
          Analyze Another Employee
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-6">

        {/* Step Indicator */}
        <div className="flex items-center gap-3 mb-6">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step >= s ? "bg-[#6366F1] text-white" : "bg-[#334155] text-[#94A3B8]"
              }`}>
                {s}
              </div>
              <span className={`text-sm ${step >= s ? "text-white" : "text-[#94A3B8]"}`}>
                {s === 1 ? "Employee Info" : "Workload"}
              </span>
              {s === 1 && <ChevronRight size={16} className="text-[#334155]" />}
            </div>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-white font-semibold text-lg mb-4">Employee Information</h2>

            <div>
              <label className="text-[#94A3B8] text-sm mb-1 block">Employee Name</label>
              <input
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                placeholder="Enter employee name"
                className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#6366F1] transition-colors"
              />
            </div>

            <div>
              <label className="text-[#94A3B8] text-sm mb-1 block">Department</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#6366F1] transition-colors"
              >
                {["Engineering", "Marketing", "HR", "Finance", "Operations"].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[#94A3B8] text-sm mb-1 block">
                Designation Level: <span className="text-white font-semibold">{form.Designation}</span>
              </label>
              <input
                type="range" min="1" max="5" value={form.Designation}
                onChange={(e) => setForm({ ...form, Designation: Number(e.target.value) })}
                className="w-full accent-[#6366F1]"
              />
              <div className="flex justify-between text-xs text-[#475569] mt-1">
                <span>Junior</span><span>Senior</span>
              </div>
            </div>

            <div>
              <label className="text-[#94A3B8] text-sm mb-1 block">Company Type</label>
              <div className="flex gap-3">
                {["Product", "Service"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setForm({ ...form, companyType: type })}
                    className={`flex-1 py-3 rounded-lg border font-medium text-sm transition-colors ${
                      form.companyType === type
                        ? "bg-[#6366F1] border-[#6366F1] text-white"
                        : "bg-[#0F172A] border-[#334155] text-[#94A3B8] hover:border-[#6366F1]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 mt-2"
            >
              Next Step <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-white font-semibold text-lg mb-4">Workload Assessment</h2>

            <div>
              <label className="text-[#94A3B8] text-sm mb-1 block">
                Resource Allocation: <span className="text-white font-semibold">{form["Resource Allocation"]}/10</span>
              </label>
              <input
                type="range" min="1" max="10"
                value={form["Resource Allocation"]}
                onChange={(e) => setForm({ ...form, "Resource Allocation": Number(e.target.value) })}
                className="w-full"
                style={{ accentColor: form["Resource Allocation"] > 7 ? "#EF4444" : form["Resource Allocation"] > 4 ? "#F59E0B" : "#10B981" }}
              />
              <div className="flex justify-between text-xs text-[#475569] mt-1">
                <span>Low</span><span>Critical</span>
              </div>
            </div>

            <div>
              <label className="text-[#94A3B8] text-sm mb-1 block">
                Mental Fatigue Score: <span className="text-white font-semibold">{form["Mental Fatigue Score"]}/10</span>
              </label>
              <input
                type="range" min="1" max="10"
                value={form["Mental Fatigue Score"]}
                onChange={(e) => setForm({ ...form, "Mental Fatigue Score": Number(e.target.value) })}
                className="w-full"
                style={{ accentColor: form["Mental Fatigue Score"] > 7 ? "#EF4444" : form["Mental Fatigue Score"] > 4 ? "#F59E0B" : "#10B981" }}
              />
              <div className="flex justify-between text-xs text-[#475569] mt-1">
                <span>Refreshed</span><span>Exhausted</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 bg-[#334155] hover:bg-[#475569] text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <ChevronLeft size={18} /> Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-3 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Predict Burnout"
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}