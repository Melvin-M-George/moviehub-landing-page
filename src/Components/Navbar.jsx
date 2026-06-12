import React from 'react'

export default function Navbar() {
  return (
    <>
        <nav>
            <h1 className="logo">MovieHub</h1>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/movies">Movies</a></li>
                    <li><a href="/movies">Series</a></li>
                    <li><a href="/about">About</a></li>
                </ul>
        </nav>
    </>
  )
}
