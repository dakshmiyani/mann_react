import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import Sidebar from './Components/Sidebar.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  const name = "Mann"
  const isLoggedIn = false

  // const [count, setCount] = useState(0)
  // const [darkMode, setDarkMode] = useState(false)

  // const handleClick = () => {
  //   setCount(count + 1)
  // }

  // const toggleDarkMode = () => {
  //   setDarkMode(!darkMode)
  // }

  return (
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Navbar />} />
      <Route path="/sidebar" element={<Sidebar/>}/>
     </Routes>
      </BrowserRouter>

  )
}

export default App