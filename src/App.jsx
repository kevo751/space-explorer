import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import DailyPhoto from './pages/DailyPhoto.jsx'
import MarsRovers from './pages/MarsRovers.jsx'
import Asteroids from './pages/Asteroids.jsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/daily-photo" element={<DailyPhoto />} />
          <Route path="/mars-rovers" element={<MarsRovers />} />
          <Route path="/asteroids" element={<Asteroids />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App