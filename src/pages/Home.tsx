import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, ExternalLink, CheckCircle } from 'lucide-react';
import CountdownTimer from '../components/CountdownTimer';
import TokenomicsGrid from '../components/TokenomicsGrid';

const Home: React.FC = () => {
  // Toggle this to test different states
  const [isTGE] = useState(false);
  const presaleAddress = '0x1234...abcd';
  const fullPresaleAddress = '0x1234567890abcdef1234567890abcdef12345678';

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      console.log('Copied to clipboard');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const features = [
    '✅ Built on Ethereum',
    '✅ 5% tax on buy/sell',
    '✅ Used in SHIB-based games',
    '✅ Earn rewards through staking',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-blue-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent" />

        <div className="relative max-w-4xl mx-auto text-center">
          {!isTGE ? (
            // Pre-TGE State
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  🚀 PWS Public Pre-sale
                </span>
                <br />
                <span className="text-white">Begins Soon!</span>
              </h1>

              <CountdownTimer />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-12 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-4 text-orange-400">Presale Contract</h3>
                <div className="flex items-center justify-center space-x-4 flex-wrap gap-2">
                  <span className="font-mono text-gray-300 bg-gray-900 px-3 py-2 rounded-lg">
                    {presaleAddress}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => copyToClipboard(fullPresaleAddress)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Copy</span>
                  </motion.button>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Etherscan</span>
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            // Post-TGE State
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-8">
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  🎮 $PWS is Live!
                </span>
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(249, 115, 22, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg flex items-center space-x-2"
                >
                  <span>💱 Buy on Uniswap</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  href="#"
                  className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-xl font-medium transition-colors flex items-center space-x-2"
                >
                  <span>📄 Etherscan</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  href="#"
                  className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-xl font-medium transition-colors flex items-center space-x-2"
                >
                  <span>💬 Telegram</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  href="#"
                  className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-xl font-medium transition-colors flex items-center space-x-2"
                >
                  <span>❌ X (Twitter)</span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-8 text-white"
          >
            What is PlayWithShib?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-300 text-center mb-12 leading-relaxed"
          >
            PlayWithShib (PWS) is a gaming-focused utility token built on Ethereum and backed by the vibrant Shiba Inu ecosystem. 
            Earn, stake, and play with $PWS across our growing list of Shiba games.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 hover:border-orange-500/50 transition-colors duration-200"
              >
                <p className="text-gray-300 font-medium">{feature}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Tokenomics Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="tokenomics"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-white"
          >
            📊 Tokenomics
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 mb-12"
          >
            Total Supply: 100,000,000 PWS | Tax: 5% Buy / 5% Sell
          </motion.p>

          <TokenomicsGrid />
        </div>
      </motion.section>
    </div>
  );
};

export default Home;