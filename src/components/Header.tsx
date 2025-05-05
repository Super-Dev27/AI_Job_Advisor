import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  
  return (
    <header className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 mb-4 md:mb-0">
            <Briefcase size={28} className="text-blue-300" />
            <span className="text-2xl font-bold">AI Job Advisor</span>
          </Link>
          
          <nav className="flex space-x-6">
            <Link 
              to="/" 
              className={`transition hover:text-blue-300 ${location.pathname === '/' ? 'text-blue-300 border-b-2 border-blue-300' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/history" 
              className={`transition hover:text-blue-300 ${location.pathname === '/history' ? 'text-blue-300 border-b-2 border-blue-300' : ''}`}
            >
              History
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;