import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './pages/home/home.jsx'
import './pages/home/home.css'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/home' element={<Home/>}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
