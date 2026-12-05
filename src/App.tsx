import { HashRouter, Route, Routes } from 'react-router-dom'
import { StoreProvider, useIdentity } from './store/StoreProvider'
import { Hub } from './pages/Hub'
import { ExamPage } from './pages/ExamPage'
import { GamePage } from './pages/GamePage'
import { SignIn } from './pages/SignIn'
import { WritingFeedback } from './pages/WritingFeedback'
import { SavedWordsProvider } from './saved/SavedWords'
import { SavedWordsPanel } from './saved/SavedWordsPanel'
import './styles/global.css'
import './styles/components.css'
import './styles/games.css'

function Gate() {
  const { email } = useIdentity()
  if (!email) return <SignIn />
  // Keyed by address: signing out drops the last address's saved words from memory too.
  return (
    <SavedWordsProvider key={email}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Hub />} />
          <Route path="/schrijven/feedback" element={<WritingFeedback />} />
          <Route path="/:examId" element={<ExamPage />} />
          <Route path="/:examId/:slug" element={<GamePage />} />
        </Routes>
      </HashRouter>
      <SavedWordsPanel />
    </SavedWordsProvider>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Gate />
    </StoreProvider>
  )
}
