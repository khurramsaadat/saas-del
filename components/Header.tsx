import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Logo: React.FC = () => (
  <svg className="h-8 w-auto text-indigo-600" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z" />
  </svg>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ['Features', 'Testimonials', 'Pricing', 'FAQ'];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Logo />
            <span className="text-xl font-bold text-gray-800">SynthWave</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link} to={`/#${link.toLowerCase()}`} className="text-gray-600 hover:text-indigo-600 transition-colors">
                {link}
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-gray-600 hover:text-indigo-600 transition-colors">Log In</Link>
            <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors shadow-sm">
              Sign Up
            </Link>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-indigo-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden mt-4">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link key={link} to={`/#${link.toLowerCase()}`} className="text-gray-600 hover:text-indigo-600 py-2" onClick={() => setIsOpen(false)}>
                  {link}
                </Link>
              ))}
              <div className="border-t border-gray-200 mt-2 pt-2 flex flex-col space-y-2">
                 <Link to="/login" className="text-gray-600 hover:text-indigo-600 py-2" onClick={() => setIsOpen(false)}>Log In</Link>
                <Link to="/signup" className="bg-indigo-600 text-white text-center px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors shadow-sm" onClick={() => setIsOpen(false)}>
                  Sign Up
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;