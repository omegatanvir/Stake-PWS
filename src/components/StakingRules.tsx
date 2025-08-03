import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Calendar, Gamepad2, Clock } from 'lucide-react';

const StakingRules: React.FC = () => {
  const rules = [
    {
      icon: Lock,
      title: 'Minimum Lockup',
      description: '3 days minimum staking period',
      color: 'text-red-400'
    },
    {
      icon: Calendar,
      title: 'Reward Vesting',
      description: 'Rewards vest over 3 months (linear)',
      color: 'text-blue-400'
    },
    {
      icon: Gamepad2,
      title: 'Early Access',
      description: 'Early access to Shiba Inu ecosystem games',
      color: 'text-green-400'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
      >
        <Clock className="h-6 w-6 text-blue-400" />
        <span>🔒 Staking Rules</span>
      </motion.h2>

      <div className="space-y-6">
        {rules.map((rule, index) => (
          <motion.div
            key={rule.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gray-900/50 rounded-xl p-4 border border-gray-600 hover:border-orange-500/50 transition-all duration-200"
          >
            <div className="flex items-start space-x-3">
              <rule.icon className={`h-6 w-6 ${rule.color} mt-1 flex-shrink-0`} />
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {rule.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {rule.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-8 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-xl p-4 border border-orange-500/20"
      >
        <h4 className="text-lg font-semibold text-orange-400 mb-2 flex items-center space-x-2">
          <Gamepad2 className="h-5 w-5" />
          <span>🎮 Gaming Benefits</span>
        </h4>
        <p className="text-gray-300 text-sm">
          Stakers get priority access to upcoming Shiba Inu ecosystem games and exclusive in-game rewards. 
          The longer you stake, the more benefits you unlock!
        </p>
      </motion.div>

      {/* APY Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="mt-6 text-center"
      >
        <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
          ~127% APY
        </div>
        <p className="text-gray-400 text-sm mt-1">
          Current staking rewards
        </p>
      </motion.div>
    </motion.div>
  );
};

export default StakingRules;