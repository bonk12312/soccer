import { motion } from 'framer-motion';
import { Twitter } from 'lucide-react';
import { useState } from 'react';

export default function PredictionForm() {
  const [homeScore, setHomeScore] = useState('');
  const [awayScore, setAwayScore] = useState('');

  const handleRedirect = () => {
    if (homeScore && awayScore) {
      const tweetText = `@soccer_gamble Arsenal ${homeScore} - ${awayScore} Chelsea`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      window.open(twitterUrl, '_blank');
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Submit Your Prediction
          </h2>
          <p className="text-gray-400">Demo form - actual predictions via X</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl border border-cyan-500/20 shadow-2xl"
        >
          <div className="mb-8">
            <label className="block text-gray-300 font-semibold mb-4 text-center text-lg">
              Arsenal vs Chelsea
            </label>
            <div className="flex items-center justify-center gap-4">
              <div className="flex-1 max-w-[120px]">
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={homeScore}
                  onChange={(e) => setHomeScore(e.target.value)}
                  placeholder="0"
                  className="w-full bg-gray-800 border border-cyan-500/30 rounded-xl px-4 py-4 text-white text-2xl text-center font-bold focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all"
                  required
                />
                <div className="text-gray-400 text-sm text-center mt-2">Arsenal</div>
              </div>

              <div className="text-gray-500 text-3xl font-bold">-</div>

              <div className="flex-1 max-w-[120px]">
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={awayScore}
                  onChange={(e) => setAwayScore(e.target.value)}
                  placeholder="0"
                  className="w-full bg-gray-800 border border-cyan-500/30 rounded-xl px-4 py-4 text-white text-2xl text-center font-bold focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all"
                  required
                />
                <div className="text-gray-400 text-sm text-center mt-2">Chelsea</div>
              </div>
            </div>
          </div>

          <motion.button
            type="button"
            onClick={handleRedirect}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-xl text-white font-bold text-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all flex items-center justify-center gap-2"
          >
            <Twitter className="w-5 h-5" />
            Post on X
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
