import './styles/global.css';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, speed, danceName, toggle, nextDance, changeSpeed } = useAnimation();

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} speed={speed} danceName={danceName} />
      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        danceName={danceName}
        onToggle={toggle}
        onNextDance={nextDance}
        onSpeedChange={changeSpeed}
      />
    </Layout>
  );
}
