'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-white font-bold text-2xl hover:text-blue-100 transition"
          >
            <span className="text-3xl">📅</span>
            <span>BookMeUp</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-white hover:text-blue-100 font-medium transition"
            >
              Home
            </Link>
            <Link 
              href="/booking" 
              className="text-white hover:text-blue-100 font-medium transition"
            >
              Book Now
            </Link>
            <Link 
              href="#services" 
              className="text-white hover:text-blue-100 font-medium transition"
            >
              Services
            </Link>
            <Link 
              href="#contact" 
              className="text-white hover:text-blue-100 font-medium transition"
            >
              Contact
            </Link>
            <Link 
              href="/booking" 
              className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-bold transition"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-blue-100 focus:outline-none"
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
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block text-white hover:bg-blue-700 px-4 py-2 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/booking"
              className="block text-white hover:bg-blue-700 px-4 py-2 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              Book Now
            </Link>
            <Link
              href="#services"
              className="block text-white hover:bg-blue-700 px-4 py-2 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="#contact"
              className="block text-white hover:bg-blue-700 px-4 py-2 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/booking"
              className="block bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded font-bold transition text-center"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
