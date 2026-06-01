import { useState } from "react";
import SearchBar from "./components/SearchBar";
import FilterChips from "./components/FilterChips";
import ExerciseGrid from "./components/ExerciseGrid";
import ExerciseDetail from "./components/ExerciseDetail";
import "./App.css";

const MUSCLE_GROUPS = ["all", "chest", "back", "legs", "arms", "shoulders", "waist"];

export default function App() {
  const [search, setSearch] = useState("");
  const [equipment, setEquipment] = useState("all");
  const [muscle, setMuscle] = useState("all");
  const [selected, setSelected] = useState(null);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">💪</span>
          FitSearch
        </div>
        <span className="nav-sub">Exercise Library</span>
      </nav>

      <div className="sticky-top">
        <SearchBar
          search={search}
          setSearch={setSearch}
          equipment={equipment}
          setEquipment={setEquipment}
        />
        <FilterChips
          muscles={MUSCLE_GROUPS}
          active={muscle}
          setMuscle={setMuscle}
        />
      </div>

      {selected && (
        <ExerciseDetail exercise={selected} onClose={() => setSelected(null)} />
      )}

      <ExerciseGrid
        search={search}
        equipment={equipment}
        muscle={muscle}
        onSelect={setSelected}
      />
    </div>
  );
}
