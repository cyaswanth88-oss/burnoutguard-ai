import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Predict from "./pages/Predict";
import Records from "./pages/Records";
import ModelInfo from "./pages/ModelInfo";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard />;
      case "predict": return <Predict />;
      case "records": return <Records />;
      case "modelinfo": return <ModelInfo />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <Header activePage={activePage} />
      <main className="ml-64 pt-20 px-8 py-6 min-h-screen bg-[#0F172A]">
        {renderPage()}
      </main>
    </div>
  );
}