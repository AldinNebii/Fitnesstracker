export default function ExerciseCard({ exercise, onSelect }) {
  return (
    <div className="exercise-card" onClick={() => onSelect(exercise)}>
      <div className="card-body">
        <h3 className="card-title">{exercise.name}</h3>
        <p className="card-meta">{exercise.equipment} · {exercise.bodyPart}</p>
        <div className="card-tags">
          <span className="tag tag-target">{exercise.target}</span>
        </div>
      </div>
    </div>
  );
}
