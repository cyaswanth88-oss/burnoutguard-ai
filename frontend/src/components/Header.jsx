import { Bell, Search, User, Sun, Moon } from "lucide-react";
import { useState } from "react";

export default function Header({ activePage }) {
  const [darkMode, setDarkMode] = useState(true);

  const pageTitles = {
    dashboard: "HR Analytics Overview",
    predict: "Employee Burnout Prediction",
    records: "Employee Records",
    modelinfo: "Model Information",
  };

  return (
<header className="fixed top-0 right-0 h-16 bg-[#1E293B] border-b border-[#334155] flex items-center justify-between px-6 z-40" style={{ left: "260px" }}>
      {/* Left - Page Title */}
      <div>
        <h1 className="text-white font-semibold text-lg">
          {pageTitles[activePage]}
        </h1>
        <p className="text-[#94A3B8] text-xs">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Right - Icons */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <button className="text-[#94A3B8] hover:text-white transition-colors">
          <Search size={20} />
        </button>

        {/* Dark/Light Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-[#94A3B8] hover:text-white transition-colors"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notification Bell */}
        <button className="relative text-[#94A3B8] hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
            3
          </span>
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 bg-[#6366F1] rounded-full flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>

      </div>
    </header>
  );
}