import React, { useState } from 'react';
import { Menu, AlertTriangle, X, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface HeaderProps {
  onNavigate?: (page: string) => void;
  activePage?: string;
}
export function Header({ onNavigate, activePage = 'dashboard' }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleNav = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
      setIsMenuOpen(false);
    }
  };
  const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard'
  },
  {
    id: 'results',
    label: 'Results'
  },
  {
    id: 'verify',
    label: 'Verify'
  },
  {
    id: 'map',
    label: 'Live Map'
  },
  {
    id: 'analysis',
    label: 'Analysis'
  },
  {
    id: 'admin',
    label: 'Admin'
  }];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-soft">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#008751] via-white to-[#008751]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-shrink-0 flex items-center cursor-pointer group"
            onClick={() => handleNav('dashboard')}>

            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mr-2.5 shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent tracking-tight mr-2">
              ElectionWatch
            </span>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-200/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wider">Live</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 h-full items-center">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 0 }}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? 'text-blue-700 bg-blue-50/80' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}>

                  {item.label}
                  {isActive &&
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 30
                    }} />

                  }
                </motion.button>);

            })}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center">
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNav('report')}
              className="flex items-center text-sm font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-all duration-200 border border-red-100 hover:border-red-200 shadow-sm hover:shadow-md">

              <AlertTriangle className="w-4 h-4 mr-2" />
              Report Issue
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              className="text-gray-500 hover:text-gray-900 p-2 rounded-xl hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}>

              <span className="sr-only">Open main menu</span>
              {isMenuOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen &&
        <motion.div
          initial={{
            height: 0,
            opacity: 0
          }}
          animate={{
            height: 'auto',
            opacity: 1
          }}
          exit={{
            height: 0,
            opacity: 0
          }}
          transition={{
            duration: 0.2,
            ease: 'easeOut'
          }}
          className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200/50 overflow-hidden shadow-xl">

            <div className="px-3 pt-3 pb-4 space-y-1">
              {navItems.map((item, index) =>
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${activePage === item.id ? 'text-blue-700 bg-blue-50 font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}>

                  {item.label}
                </motion.button>
            )}
              <div className="pt-4 mt-4 border-t border-gray-100">
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.05 }}
                  onClick={() => handleNav('report')}
                  className="w-full text-left px-4 py-3 rounded-xl text-base font-medium text-red-600 hover:bg-red-50 transition-all duration-200 flex items-center">

                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Report Issue
                </motion.button>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}