import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import DailyPhoto from './pages/DailyPhoto.jsx'
import MarsRovers from './pages/MarsRovers.jsx'
import Asteroids from './pages/Asteroids.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/daily-photo" element={<DailyPhoto />} />
      <Route path="/mars-rovers" element={<MarsRovers />} />
      <Route path="/asteroids" element={<Asteroids />} />
    </Routes>
  )
}

export default App