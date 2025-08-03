import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Copy } from 'lucide-react';

const Footer: React.FC = () => {
  const contractAddress = '0x0000...PWS';
  const fullContractAddress = '0x0000000000000000000000000000000000PWS';

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // In a real app, you'd show a toast notification here
      console.log('Copied to clipboard');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const socialLinks = [
    { name: 'Etherscan', url: '#', icon: ExternalLink },
    { name: 'Telegram', url: '#', icon: ExternalLink },
    { name: 'X (Twitter)', url: '#', icon: ExternalLink },
    { name: 'Uniswap', url: '#', icon: ExternalLink },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-black border-t border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Left side - Contract info */}
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
            <p className="text-gray-300 text-sm">
              Powered by the Shiba Inu Ecosystem
            </p>
            <div className="flex items-center space-x-2 bg-gray-800 rounded-lg px-3 py-1">
              <span className="text-xs text-gray-400">Contract:</span>
              <span className="text-xs text-white font-mono">{contractAddress}</span>
              <button
                onClick={() => copyToClipboard(fullContractAddress)}
                className="text-gray-400 hover:text-orange-400 transition-colors"
              >
                <Copy className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Right side - Social links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center space-x-1 text-sm"
              >
                <span>{link.name}</span>
                <link.icon className="h-3 w-3" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 pt-4 border-t border-gray-800 text-center"
        >
          <p className="text-xs text-gray-500">
            © 2025 PlayWithShib. This is a demo dApp for educational purposes. Not financial advice.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;