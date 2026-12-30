import { MotionConfig } from 'framer-motion';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { ChapterStateProvider } from './hooks/useChapterState.jsx';
import ChapterWorkspace from './pages/ChapterWorkspace.jsx';

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ChapterStateProvider>
          <ChapterWorkspace />
        </ChapterStateProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
