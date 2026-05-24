import { useState } from "react";
import { Search, Download, ChevronLeft, ChevronRight } from "lucide-react";

const mockEmployees = [
  { id: "EMP001", name: "Rahul Sharma", dept: "Engineering", designation: 4, risk: "HIGH", confidence: 84.2, date: "2026-05-24" },
  { id: "EMP002", name: "Priya Patel", dept: "Marketing", designation: 3, risk: "MEDIUM", confidence: 61.5, date: "2026-05-24" },
  { id: "EMP003", name: "Amit Kumar", dept: "HR", designation: 2, risk: "LOW", confidence: 91.3, date: "2026-05-23" },
  { id: "EMP004", name: "Sneha Reddy", dept: "Finance", designation: 4, risk: "HIGH", confidence: 78.9, date: "2026-05-23" },
  { id: "EMP005", name: "Karan Singh", dept: "Operations", designation: 3, risk: "MEDIUM", confidence: 55.2, date: "2026-05-23" },
  { id: "EMP006", name: "Anjali Mehta", dept: "Engineering", designation: 5, risk: "HIGH", confidence: 88.1, date: "2026-05-22" },
  { id: "EMP007", name: "Vikram Nair", dept: "Marketing", designation: 2, risk: "LOW", confidence: 77.4, date: "2026-05-22" },
  { id: "EMP008", name: "Divya Iyer", dept: "HR", designation: 3, risk: "MEDIUM", confidence: 63.8, date: "2026-05-22" },
  { id: "EMP009", name: "Rohan Das", dept: "Finance", designation: 1, risk: "LOW", confidence: 82.6, date: "2026-05-21" },
  { id: "EMP010", name: "Meera Joshi", dept: "Operations", designation: 4, risk: "HIGH", confidence: 79.3, date: "2026-05-21" },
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

export default function Records() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState("id");
  const [sortDir, setSortDir] = useState("asc");
  const perPage = 5;

  const filtered = mockEmployees
    .filter(
      (e) =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.dept.toLowerCase().includes(search.toLowerCase()) ||
        e.risk.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const exportCSV = () => {
    const headers = ["ID", "Name", "Department", "Designation", "Risk", "Confidence", "Date"];
    const rows = mockEmployees.map((e) =>
      [e.id, e.name, e.dept, e.designation, e.risk, e.confidence, e.date].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "burnoutguard_records.csv";
    a.click();
  };

  const thClass = "text-left pb-3 text-[#94A3B8] text-sm font-medium cursor-pointer hover:text-white transition-colors";

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="bg-[#1E293B] border border-[#334155] rounded-lg pl-9 pr-4 py-2 text-white text-sm placeholder-[#475569] focus:outline-none focus:border-[#6366F1] w-72"
          />
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Table */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#334155]">
              {[
                { label: "ID", key: "id" },
                { label: "Name", key: "name" },
                { label: "Department", key: "dept" },
                { label: "Designation", key: "designation" },
                { label: "Risk Level", key: "risk" },
                { label: "Confidence", key: "confidence" },
                { label: "Date", key: "date" },
              ].map((col) => (
                <th key={col.key} className={thClass} onClick={() => handleSort(col.key)}>
                  {col.label} {sortKey === col.key ? (sortDir === "asc" ? "↑" : "↓") : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((emp, i) => (
              <tr key={i} className="border-b border-[#334155] hover:bg-[#0F172A] transition-colors">
                <td className="py-3 text-[#6366F1] text-sm font-mono">{emp.id}</td>
                <td className="py-3 text-white text-sm">{emp.name}</td>
                <td className="py-3 text-[#94A3B8] text-sm">{emp.dept}</td>
                <td className="py-3 text-[#94A3B8] text-sm">Level {emp.designation}</td>
                <td className="py-3">{riskBadge(emp.risk)}</td>
                <td className="py-3 text-[#94A3B8] text-sm">{emp.confidence}%</td>
                <td className="py-3 text-[#475569] text-sm">{emp.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-[#475569] text-sm">
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="p-1 text-[#94A3B8] hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  page === i + 1
                    ? "bg-[#6366F1] text-white"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              className="p-1 text-[#94A3B8] hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}