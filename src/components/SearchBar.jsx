const EQUIPMENT_OPTIONS = [
  "all", "barbell", "dumbbell", "cable", "machine",
  "body weight", "kettlebell", "resistance band", "band"
];

export default function SearchBar({ search, setSearch, equipment, setEquipment }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search exercises..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>✕</button>
        )}
      </div>
      <select
        className="equipment-select"
        value={equipment}
        onChange={(e) => setEquipment(e.target.value)}
      >
        {EQUIPMENT_OPTIONS.map((eq) => (
          <option key={eq} value={eq}>
            {eq === "all" ? "All equipment" : eq.charAt(0).toUpperCase() + eq.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
