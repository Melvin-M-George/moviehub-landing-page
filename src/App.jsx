import React from 'react'
import "./Components/style.css"
import Navbar from './Components/Navbar.jsx'
import RightBox from './Components/RightBox.jsx'
export default function App() {
  return (
    <>
      <div className="container">
        <Navbar />
        <div className="box">
          <RightBox />
        </div>
      </div>
    </>
  )
}
