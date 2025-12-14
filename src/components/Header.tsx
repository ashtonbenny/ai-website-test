import { Calendar, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-cyan-500/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Ash AI
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-300 hover:text-cyan-400 transition-colors">
              Services
            </a>
            <a href="#process" className="text-gray-300 hover:text-cyan-400 transition-colors">
              Process
            </a>
            <a href="#benefits" className="text-gray-300 hover:text-cyan-400 transition-colors">
              Benefits
            </a>
            <button className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-3 rounded-lg transition-all transform hover:scale-105">
              <Calendar className="w-4 h-4" />
              <span>Book a Call</span>
            </button>
          </div>

          <button
            className="md:hidden text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a
              href="#services"
              className="block text-gray-300 hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#process"
              className="block text-gray-300 hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Process
            </a>
            <a
              href="#benefits"
              className="block text-gray-300 hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Benefits
            </a>
            <button className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg">
              <Calendar className="w-4 h-4" />
              <span>Book a Call</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
