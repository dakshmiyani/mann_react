import React from 'react'
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function Sidebar(props) {
    const movies=["avengers","spiderman","ironman"]

    useEffect(()=>{
        console.log("Components mounted")
    },[])
  return (
    <div>Sidebar
      <h1>{props.userName}</h1>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <ul>
        {movies.map((movie,index)=>{
            return <li key={index}>{movie}</li>
        })}
      </ul>
    </div>

  )
}

export default Sidebar
