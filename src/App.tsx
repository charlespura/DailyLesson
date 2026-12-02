import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LessonPage from './pages/LessonPage'
import QuizPage from './pages/QuizPage'
import LabsPage from './pages/LabsPage'
import LabPage from './pages/LabPage'
import JourneyPage from './pages/JourneyPage'
import NotFound from './pages/NotFound'

// HashRouter: GitHub Pages has no SPA fallback, so hash URLs keep deep links and refreshes working.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="lessons/:slug" element={<LessonPage />} />
          <Route path="lessons/:slug/quiz" element={<QuizPage />} />
          <Route path="labs" element={<LabsPage />} />
          <Route path="labs/:slug" element={<LabPage />} />
          <Route path="journey" element={<JourneyPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
