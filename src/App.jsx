import { useState } from "react";
import { StoreProvider, useStore } from "./state/store.jsx";
import { Onboarding, StudentHome, UnitView, ActivityPlayer, Shop, CelebrationToast } from "./components/student.jsx";
import Dashboard from "./parent/Dashboard.jsx";
import { SHOP } from "./engine/rewards.js";

function Main() {
  const { state } = useStore();
  const [view, setView] = useState({ name: "home" });

  if (!state.profile) return <Onboarding />;

  const bgItem = SHOP.find((s) => s.id === state.rewards.equipped.background);
  const bgStyle = bgItem?.value ? { background: bgItem.value, borderRadius: "var(--radius)", padding: 12, minHeight: "96vh" } : {};

  const startConcept = (unit, concept) => {
    // start with the first not-yet-done activity, else the first
    const fresh = concept.activities.find((a) => !state.doneActivities[a.id]) || concept.activities[0];
    setView({ name: "play", unit, concept, activity: fresh });
  };

  return (
    <div style={bgStyle}>
      <CelebrationToast />
      {view.name === "home" && (
        <>
          <StudentHome
            onOpenUnit={(unit) => setView({ name: "unit", unit })}
            onOpenShop={() => setView({ name: "shop" })}
            onPlayConcept={startConcept}
          />
          <p className="center no-print" style={{ marginTop: 24 }}>
            <button className="btn-ghost btn-small" onClick={() => setView({ name: "parent" })}>👨‍👩‍👧 Grown-ups</button>
          </p>
        </>
      )}
      {view.name === "unit" && (
        <UnitView
          unit={view.unit}
          onBack={() => setView({ name: "home" })}
          onPlay={(concept) => startConcept(view.unit, concept)}
        />
      )}
      {view.name === "play" && (
        <ActivityPlayer
          unit={view.unit}
          concept={view.concept}
          startActivity={view.activity}
          onExit={() => setView({ name: "unit", unit: view.unit })}
        />
      )}
      {view.name === "shop" && <Shop onBack={() => setView({ name: "home" })} />}
      {view.name === "parent" && <Dashboard onExit={() => setView({ name: "home" })} />}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Main />
    </StoreProvider>
  );
}
