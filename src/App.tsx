import { BrowserRouter, Route, Routes } from 'react-router'
import NotFound from './pages/NotFound'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import CursorGlow from './components/CursorGlow'

function App() {
  return (
    <BrowserRouter>
      <CursorGlow />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ScrollToTop />
    </BrowserRouter>
  )
}

export default App
