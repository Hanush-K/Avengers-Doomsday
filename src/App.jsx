import { MotionConfig } from 'motion/react';
import { AppRouter } from './routes/AppRouter';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppRouter />
    </MotionConfig>
  );
}

export default App;
