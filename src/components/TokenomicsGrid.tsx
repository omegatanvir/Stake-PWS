import React from 'react';
import { motion } from 'framer-motion';

const TokenomicsGrid: React.FC = () => {
  const tokenomicsData = [
    {
      emoji: '🎁',
      category: 'Community Airdrop',
      allocation: '5%',
      amount: '5M tokens',
      description: 'To 700 $SHIB holders ($1k+ wallets with recent DEX trades)',
      color: 'from-pink-500 to-rose-500'
    },
    {
      emoji: '💧',
      category: 'Liquidity Pool',
      allocation: '60%',
      amount: '60M tokens',
      description: 'For DEX & CEX liquidity provision',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      emoji: '🚀',
      category: 'Public Pre-sale',
      allocation: '10%',
      amount: '10M tokens',
      description: '100% to liquidity, unlocked at TGE',
      color: 'from-purple-500 to-violet-500'
    },
    {
      emoji: '🏆',
      category: 'Staking',
      allocation: '10%',
      amount: '10M tokens',
      description: 'Earn $PWS by staking, 3-day lock, 3-month linear vesting, early game access',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      emoji: '🎮',
      category: 'P2E Rewards',
      allocation: '15%',
      amount: '15M tokens',
      description: 'Reserved for future rewards inside Shiba games',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tokenomicsData.map((item, index) => (
        <motion.div
          key={item.category}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ 
            scale: 1.02, 
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
            borderColor: 'rgba(249, 115, 22, 0.5)'
          }}
          className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
              {item.emoji}
            </span>
            <div className="text-right">
              <div className={`text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                {item.allocation}
              </div>
              <div className="text-sm text-gray-400">
                {item.amount}
              </div>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-200">
            {item.category}
          </h3>
          
          <p className="text-gray-400 text-sm leading-relaxed">
            {item.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default TokenomicsGrid;