import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Gift, Gamepad2, Calendar } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';
import StakingInterface from '../components/StakingInterface';
import StakingRules from '../components/StakingRules';

const Staking: React.FC = () => {
  const { isConnected, connectWallet } = useWeb3();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              🏆 Stake $PWS
            </span>
          </h1>
          <p className="text-xl text-gray-300">
            Earn rewards and get early access to Shiba games
          </p>
        </motion.div>

        {!isConnected ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 border border-gray-700"
          >
            <Lock className="h-16 w-16 text-gray-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">
              Please connect your wallet to begin staking
            </h2>
            <p className="text-gray-400 mb-8">
              Connect your MetaMask wallet to access the staking interface and start earning $PWS rewards.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(59, 130, 246, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={connectWallet}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg flex items-center space-x-2 mx-auto"
            >
              <span>🔌 Connect Wallet</span>
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <StakingInterface />
            <StakingRules />
          </div>
        )}
      </div>
    </div>
  );
};

export default Staking;