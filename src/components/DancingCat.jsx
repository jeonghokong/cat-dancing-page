import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

export default function DancingCat({ isPlaying, speed, danceName }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  };

  return (
    <div className="cat-stage">
      <div
        className={`cat-wrapper dance-${danceName}`}
        style={animationStyle}
        role="img"
        aria-label="춤추는 고양이"
      >
        <img
          src={catSvg}
          alt="dancing cat"
          className="cat-image"
          draggable="false"
        />
      </div>
      <div className={`cat-shadow ${isPlaying ? 'shadow-animate' : ''}`} style={animationStyle} />
      {isPlaying && (
        <div className="sparkles">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="sparkle"
              style={{
                '--delay': `${i * 0.3}s`,
                '--x': `${(i % 3) * 60 - 60}px`,
              }}
            >
              {['✨', '⭐', '💫', '🌟', '✨', '⭐'][i]}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
