import React, { useState } from "react";
import TopStatusBar from "./components/layout/TopStatusBar";
import BottomDock from "./components/layout/BottomDock";
import Home from "./pages/Home/Home";

function App() {
  const [activeRoute, setActiveRoute] = useState("home");

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Krishnakishor_Resume.pdf";
    link.click();
  };

  return (
    <>
      <TopStatusBar />
      {activeRoute === "home" && <Home />}
      {activeRoute === "work" && (
        <div style={{ padding: "4rem 2rem", textAlign: "center", fontFamily: "var(--font-mono)" }}>
          WORK PAGE // COMING NEXT
        </div>
      )}
      <BottomDock
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        onOpenNotes={() => alert("Notes modal wiring next")}
        onOpenResume={handleDownloadResume}
      />
    </>
  );
}

export default App;