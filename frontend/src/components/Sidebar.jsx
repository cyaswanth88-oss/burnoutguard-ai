import { useState } from "react";
import { LayoutDashboard, Brain, Users, Info, Flame } from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "predict", label: "Predict Burnout", icon: Brain },
  { id: "records", label: "Employee Records", icon: Users },
  { id: "modelinfo", label: "Model Info", icon: Info },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <div className="fixed left-0 top-0 h-screen w-60 bg-[#1E293B] border-r border-[#334155] flex flex-col z-50">
      
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[#334155]">
        <Flame className="text-[#6366F1]" size={24} />
        <span className="text-white font-bold text-lg">BurnoutGuard</span>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#6366F1] text-white"
                  : "text-[#94A3B8] hover:bg-[#0F172A] hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Status Badge */}
      <div className="px-6 py-4 border-t border-[#334155]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></div>
          <span className="text-[#10B981] text-xs font-medium">Model: Live</span>
        </div>
        <p className="text-[#475569] text-xs mt-1">GradientBoostingClassifier</p>
      </div>
    </div>
  );
}