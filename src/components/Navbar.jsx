import React from 'react'
import { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b">
      <div className="container mx-auto flex items-center justify-between p-3">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <img
            src="/logo.svg"
            alt="Logo"
            className="w-24" // roughly 25% of container width
          />
        </a>

        {/* Hamburger for mobile */}
        <button
          className="lg:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Menu Links */}
        <ul
          className={`flex flex-col lg:flex-row gap-5 lg:gap-8 mt-3 lg:mt-0 absolute lg:static bg-white w-full lg:w-auto left-0 lg:left-auto px-5 lg:px-0 py-5 lg:py-0 transition-all duration-300 ${
            isOpen ? "top-16" : "-top-96"
          }`}
        >
          <li>
            <a href="/signup" className="text-gray-700 hover:text-blue-600 font-medium">
              Signup
            </a>
          </li>
          <li>
            <a href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
              About
            </a>
          </li>
          <li>
            <a href="/product" className="text-gray-700 hover:text-blue-600 font-medium">
              Product
            </a>
          </li>
          <li>
            <a href="/pricing" className="text-gray-700 hover:text-blue-600 font-medium">
              Pricing
            </a>
          </li>
          <li>
            <a href="/support" className="text-gray-700 hover:text-blue-600 font-medium">
              Support
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
