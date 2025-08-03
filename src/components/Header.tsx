import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dog, Menu, X, ExternalLink } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { account, isConnected, isConnecting, connectWallet, disconnectWallet } = useWeb3();
  const location = useLocation();

  const navigationLinks = [
    { name: 'Home', path: '/', internal: true },
    { name: 'Staking', path: '/staking', internal: true },
    { name: 'Tokenomics', path: '#tokenomics', internal: true },
    { name: 'Docs', path: '#', internal: false },
    { name: 'Telegram', path: '#', internal: false },
    { name: 'X (Twitter)', path: '#', internal: false },
    { name: 'Uniswap', path: '#', internal: false },
  ];

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Dog className="h-8 w-8 text-orange-500 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
              PlayWithShib
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <div key={link.name}>
                {link.internal ? (
                  <Link
                    to={link.path}
                    className={`text-sm font-medium transition-colors duration-200 hover:text-orange-400 relative ${
                      location.pathname === link.path ? 'text-orange-400' : 'text-gray-300'
                    }`}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="underline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-400"
                      />
                    )}
                  </Link>
                ) : (
                  <a
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* Wallet Connect Button */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={disconnectWallet}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-orange-500/25"
              >
                {formatAddress(account!)}
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={connectWallet}
                disabled={isConnecting}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-blue-500/25 disabled:opacity-50"
              >
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </motion.button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-300 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-800 py-4"
          >
            <nav className="flex flex-col space-y-3">
              {navigationLinks.map((link) => (
                <div key={link.name}>
                  {link.internal ? (
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`text-sm font-medium transition-colors duration-200 hover:text-orange-400 ${
                        location.pathname === link.path ? 'text-orange-400' : 'text-gray-300'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;