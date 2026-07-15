import { BrowserRouter, Route, Routes } from 'react-router'
import NotFound from './pages/NotFound'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
