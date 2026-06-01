export default function FilterChips({ muscles, active, setMuscle }) {
  return (
    <div className="filter-chips">
      {muscles.map((m) => (
        <button
          key={m}
          className={`chip ${active === m ? "chip-active" : ""}`}
          onClick={() => setMuscle(m)}
        >
          {m === "all" ? "All" : m.charAt(0).toUpperCase() + m.slice(1)}
        </button>
      ))}
    </div>
  );
}
