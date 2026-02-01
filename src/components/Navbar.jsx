import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-violet-600 via-violet-700 to-indigo-600 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-full shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="font-extrabold text-lg leading-none">iTask</div>
            <div className="text-xs opacity-90">Simple. Fast. Focused.</div>
          </div>
        </div>

        <ul className="hidden sm:flex items-center gap-6 text-sm opacity-90">
          <li>
            <Link to="/" className='hover:opacity-100 transition-opacity'>Home</Link>
          </li>
          <li>
            <Link to="/about" className='hover:opacity-100 transition-opacity'>About</Link>
          </li>
          <li>
            <Link to="/contact" className='hover:opacity-100 transition-opacity'>Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
