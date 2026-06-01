import { useExercises } from "../hooks/useExercises";
import ExerciseCard from "./ExerciseCard";

export default function ExerciseGrid({ search, equipment, muscle, onSelect }) {
  const { exercises, loading, error } = useExercises({ search, equipment, muscle });

  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p className="state-text">Loading exercises...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container">
        <p className="state-emoji">⚠️</p>
        <p className="state-text">Something went wrong: {error}</p>
        <p className="state-sub">Check your API key in useExercises.js</p>
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div className="state-container">
        <p className="state-emoji">🤷</p>
        <p className="state-text">No exercises found</p>
        <p className="state-sub">Try a different search or filter</p>
      </div>
    );
  }

  return (
    <div className="exercise-grid">
      <p className="results-count">{exercises.length} exercises found</p>
      <div className="grid">
        {exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
