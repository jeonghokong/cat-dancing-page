import './AnimationControls.css';

const DANCES = [
  { id: 'bounce', label: '바운스', emoji: '🐱' },
  { id: 'spin',   label: '스핀',   emoji: '🌀' },
  { id: 'wave',   label: '웨이브', emoji: '👋' },
  { id: 'groove', label: '그루브', emoji: '🎵' },
];

export default function AnimationControls({ isPlaying, speed, danceName, onToggle, onNextDance, onSpeedChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 컨트롤">
      <button
        className={`btn-play ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '정지' : '재생'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span>{isPlaying ? '정지' : '재생'}</span>
      </button>

      <button
        className="btn-dance"
        onClick={onNextDance}
        aria-label="다음 댄스 동작"
      >
        <span className="btn-icon">🎲</span>
        <span>댄스 변경</span>
      </button>

      <div className="speed-control">
        <label htmlFor="speed-range" className="speed-label">
          속도 <span className="speed-value">{speed}x</span>
        </label>
        <input
          id="speed-range"
          type="range"
          min="0.5"
          max="3"
          step="0.5"
          value={speed}
          onChange={e => onSpeedChange(parseFloat(e.target.value))}
          aria-label={`재생 속도 ${speed}배`}
          className="speed-slider"
        />
        <div className="speed-ticks">
          {[0.5, 1, 1.5, 2, 2.5, 3].map(s => (
            <span key={s} className={speed === s ? 'tick active' : 'tick'}>{s}x</span>
          ))}
        </div>
      </div>

      <div className="dance-list" role="list">
        {DANCES.map(d => (
          <span
            key={d.id}
            role="listitem"
            className={`dance-chip ${danceName === d.id ? 'active' : ''}`}
          >
            {d.emoji} {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
