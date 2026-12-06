import {createRoot} from 'react-dom/client';
import * as FramerMotion from 'framer-motion';
import App from './App.tsx';
import './index.css';

// Framer Motion dev warnings suppression per spec
if (typeof window !== 'undefined') {
  (window as unknown as { Motion: typeof FramerMotion; FramerMotion: typeof FramerMotion }).Motion = FramerMotion;
  (window as unknown as { Motion: typeof FramerMotion; FramerMotion: typeof FramerMotion }).FramerMotion = FramerMotion;

  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    const msg = typeof args[0] === 'string' ? args[0] : '';
    if (
      msg.includes('Each child in a list should have a unique "key" prop') &&
      args.some(a => typeof a === 'string' && a.includes('motion.'))
    ) {
      return;
    }
    originalConsoleError.apply(console, args);
  };
}

createRoot(document.getElementById('root')!).render(<App />);

