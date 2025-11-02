'use client';

import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-black text-white z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold">Uber</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#ride" className="hover:text-gray-300 transition-colors">
              Ride
            </a>
            <a href="#drive" className="hover:text-gray-300 transition-colors">
              Drive
            </a>
            <a href="#business" className="hover:text-gray-300 transition-colors">
              Business
            </a>
            <a href="#about" className="hover:text-gray-300 transition-colors">
              About
            </a>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-6 py-2 text-sm font-medium hover:bg-gray-900 rounded-full transition-colors">
              Log in
            </button>
            <button className="px-6 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-gray-100 transition-colors">
              Sign up
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-gray-900 transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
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
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <a
              href="#ride"
              className="block px-3 py-2 rounded-md hover:bg-gray-900 transition-colors"
            >
              Ride
            </a>
            <a
              href="#drive"
              className="block px-3 py-2 rounded-md hover:bg-gray-900 transition-colors"
            >
              Drive
            </a>
            <a
              href="#business"
              className="block px-3 py-2 rounded-md hover:bg-gray-900 transition-colors"
            >
              Business
            </a>
            <a
              href="#about"
              className="block px-3 py-2 rounded-md hover:bg-gray-900 transition-colors"
            >
              About
            </a>
            <div className="pt-4 space-y-2">
              <button className="w-full px-6 py-2 text-sm font-medium hover:bg-gray-900 rounded-full transition-colors">
                Log in
              </button>
              <button className="w-full px-6 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-gray-100 transition-colors">
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
