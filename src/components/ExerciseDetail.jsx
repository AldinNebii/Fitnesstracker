export default function ExerciseDetail({ exercise, onClose }) {
  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose}>✕</button>

        <div className="detail-content">
          <img
            src={exercise.gifUrl}
            alt={exercise.name}
            className="detail-gif"
          />
          <div className="detail-info">
            <h2 className="detail-name">{exercise.name}</h2>

            <div className="detail-row">
              <span className="detail-label">Body part</span>
              <span className="detail-value">{exercise.bodyPart}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Target muscle</span>
              <span className="detail-value highlight">{exercise.target}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Equipment</span>
              <span className="detail-value">{exercise.equipment}</span>
            </div>

            {exercise.secondaryMuscles?.length > 0 && (
              <div className="detail-secondary">
                <span className="detail-label">Secondary muscles</span>
                <div className="secondary-tags">
                  {exercise.secondaryMuscles.map((m) => (
                    <span key={m} className="tag">{m}</span>
                  ))}
                </div>
              </div>
            )}

            {exercise.instructions?.length > 0 && (
              <div className="detail-instructions">
                <span className="detail-label">How to do it</span>
                <ol className="instructions-list">
                  {exercise.instructions.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
