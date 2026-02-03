import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Scholarships from './pages/Scholarships'
import CollegeResearch from './pages/CollegeResearch'
import TestPrep from './pages/TestPrep'
import CSSProfile from './pages/CSSProfile'
import EssayHelper from './pages/EssayHelper'
import TimeManagement from './pages/TimeManagement'
import MentalHealth from './pages/MentalHealth'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="scholarships" element={<Scholarships />} />
        <Route path="colleges" element={<CollegeResearch />} />
        <Route path="test-prep" element={<TestPrep />} />
        <Route path="css-profile" element={<CSSProfile />} />
        <Route path="essays" element={<EssayHelper />} />
        <Route path="time-management" element={<TimeManagement />} />
        <Route path="mental-health" element={<MentalHealth />} />
      </Route>
    </Routes>
  )
}

export default App
