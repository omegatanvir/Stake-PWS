import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Gift, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { useWeb3 } from '../context/Web3Context';

const StakingInterface: React.FC = () => {
  const { balance, stakedAmount, rewardsEarned } = useWeb3();
  const [stakeAmount, setStakeAmount] = useState('');
  const [unstakeAmount, setUnstakeAmount] = useState('');
  const [isStakeModalOpen, setIsStakeModalOpen] = useState(false);
  const [isUnstakeModalOpen, setIsUnstakeModalOpen] = useState(false);
  const [isStaking, setIsStaking] = useState(false);
  const [isUnstaking, setIsUnstaking] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);

  const handleStake = async () => {
    if (!stakeAmount || isNaN(Number(stakeAmount))) return;
    
    setIsStaking(true);
    // Simulate staking transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsStaking(false);
    setIsStakeModalOpen(false);
    setStakeAmount('');
  };

  const handleUnstake = async () => {
    if (!unstakeAmount || isNaN(Number(unstakeAmount))) return;
    
    setIsUnstaking(true);
    // Simulate unstaking transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUnstaking(false);
    setIsUnstakeModalOpen(false);
    setUnstakeAmount('');
  };

  const handleClaimRewards = async () => {
    setIsClaiming(true);
    // Simulate claiming transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsClaiming(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
    >
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
        <TrendingUp className="h-6 w-6 text-orange-400" />
        <span>Your Staking Portfolio</span>
      </h2>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 gap-4 mb-8">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-900/50 rounded-xl p-4 border border-gray-600"
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Your $PWS Balance</span>
            <span className="text-2xl font-bold text-white">{balance}</span>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-900/50 rounded-xl p-4 border border-gray-600"
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Staked Amount</span>
            <span className="text-2xl font-bold text-orange-400">{stakedAmount}</span>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-900/50 rounded-xl p-4 border border-gray-600"
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Rewards Earned</span>
            <span className="text-2xl font-bold text-green-400">{rewardsEarned}</span>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(249, 115, 22, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsStakeModalOpen(true)}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-lg flex items-center justify-center space-x-2"
        >
          <ArrowUpCircle className="h-5 w-5" />
          <span>📥 Stake</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(34, 197, 94, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClaimRewards}
          disabled={isClaiming}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <Gift className="h-5 w-5" />
          <span>{isClaiming ? 'Claiming...' : '💸 Claim'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(239, 68, 68, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsUnstakeModalOpen(true)}
          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-lg flex items-center justify-center space-x-2"
        >
          <ArrowDownCircle className="h-5 w-5" />
          <span>📤 Unstake</span>
        </motion.button>
      </div>

      {/* Stake Modal */}
      {isStakeModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setIsStakeModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800 rounded-2xl p-6 border border-gray-700 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white mb-4">Stake $PWS</h3>
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="Enter amount to stake"
              className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-orange-500 focus:outline-none mb-4"
            />
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStake}
                disabled={isStaking}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition-colors disabled:opacity-50"
              >
                {isStaking ? 'Staking...' : 'Stake'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsStakeModalOpen(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-xl font-bold transition-colors"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Unstake Modal */}
      {isUnstakeModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setIsUnstakeModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800 rounded-2xl p-6 border border-gray-700 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white mb-4">Unstake $PWS</h3>
            <input
              type="number"
              value={unstakeAmount}
              onChange={(e) => setUnstakeAmount(e.target.value)}
              placeholder="Enter amount to unstake"
              className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-red-500 focus:outline-none mb-4"
            />
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleUnstake}
                disabled={isUnstaking}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold transition-colors disabled:opacity-50"
              >
                {isUnstaking ? 'Unstaking...' : 'Unstake'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsUnstakeModalOpen(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-xl font-bold transition-colors"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StakingInterface;