import { useState } from 'react'
import './App.css'
import {BrowserRouter, Route, Routes, Link, Outlet} from 'react-router-dom'

import SignUpPage from './pages/sing_up/signup.jsx'
import Header from './components/header/header.jsx'
import LoginPage from './pages/login/login.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <div className='header'>
        <Header></Header>
      </div>
      <div className='container'>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
