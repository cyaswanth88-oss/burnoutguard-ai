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
    <div className="min-h-screen bg-[#0F172A] flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col min-h-screen" style={{ marginLeft: "260px" }}>
        <Header activePage={activePage} />
        <main className="flex-1 p-8 bg-[#0F172A]" style={{ marginTop: "80px" }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}