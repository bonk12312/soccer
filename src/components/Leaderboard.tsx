import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const leaderboardData: any[] = [];

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Leaderboard
          </h2>
          <p className="text-gray-400 text-lg">Top predictors of the season</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl border border-cyan-500/20 overflow-hidden shadow-2xl"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-cyan-600 to-blue-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                    Player
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-white uppercase tracking-wider">
                    Correct
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-white uppercase tracking-wider">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <Trophy className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg font-semibold">No predictions yet</p>
                      <p className="text-gray-600 text-sm mt-2">Be the first to make a prediction!</p>
                    </td>
                  </tr>
                ) : (
                  leaderboardData.map((player, index) => (
                    <motion.tr
                      key={player.rank}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ backgroundColor: 'rgba(6, 182, 212, 0.05)' }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center justify-center w-10">
                          <span className="text-gray-500 font-bold">#{player.rank}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="text-white font-semibold text-lg">{player.handle}</span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className="text-cyan-400 font-bold">{player.predictions}</span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className="bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-1 rounded-full text-white font-bold text-sm">
                          {player.score}
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
