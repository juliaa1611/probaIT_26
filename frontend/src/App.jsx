import { useState } from 'react'
import './App.css'

import SignUpPage from './pages/sing_up/signup.jsx'
import Header from './components/header/header.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='header'>
        <Header></Header>
      </div>
      <div className='container'>
        <SignUpPage></SignUpPage>
      </div>
    </>
  )
}

export default App
