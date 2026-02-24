import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="
        mx-auto max-w-7xl px-6 md:px-8 lg:px-10
        py-4 md:py-5
        bg-space-blue/30 backdrop-blur-md backdrop-blur-xs
        border-b border-blue-400/20
        shadow-glow-sm
      ">
        {/* Desktop & Tablet */}
        <div className="hidden md:flex items-center justify-center gap-10 lg:gap-14">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative px-4 py-2.5 rounded-xl text-lg font-medium transition-all duration-300 ease-out
                hover:text-neon-blue hover:scale-110 hover:-translate-y-1 hover:shadow-glow
                ${isActive
                  ? 'text-neon-blue shadow-glow border-b-2 border-neon-blue'
                  : 'text-gray-300'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center justify-between">
          <div className="text-xl font-bold tracking-wide text-neon-blue">
            {/* You can put a small logo/text here if you want */}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-neon-blue focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-8 h-8"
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

      {/* Mobile Menu - Slide down */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-400 ease-in-out
          ${isOpen ? 'max-h-96 py-6 opacity-100' : 'max-h-0 py-0 opacity-0'}
          bg-space-blue/40 backdrop-blur-lg border-b border-blue-400/20
        `}
      >
        <div className="flex flex-col items-center gap-6 px-6">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-xl font-medium transition-all duration-300
                hover:text-neon-blue hover:scale-105
                ${isActive ? 'text-neon-blue' : 'text-gray-300'}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}