import { Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full bg-black/80 backdrop-blur-lg border-b border-cyan-500/20 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-8 h-8 text-cyan-400" />
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Soccer Gamble
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Home
          </a>
          <a href="#leaderboard" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Leaderboard
          </a>
          <a href="#how-it-works" className="text-gray-300 hover:text-cyan-400 transition-colors">
            How It Works
          </a>
          <a
            href="https://twitter.com/soccer_gamble"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            Join the Game
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
