import { motion } from 'framer-motion';
import { AtSign, MessageSquare, Trophy } from 'lucide-react';

const steps = [
  {
    icon: AtSign,
    title: 'Tag @soccer_gamble on X',
    description: 'Mention our account in your post to enter your prediction',
  },
  {
    icon: MessageSquare,
    title: 'Post your score prediction',
    description: 'Share your match prediction with the exact score',
  },
  {
    icon: Trophy,
    title: 'Earn points when you\'re right',
    description: 'Get points for correct predictions and climb the leaderboard',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-gray-400 text-lg">Three simple steps to start playing</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all shadow-lg hover:shadow-cyan-500/20"
            >
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/50">
                <step.icon className="w-8 h-8 text-white" />
              </div>

              <div className="mb-4 text-cyan-400 font-bold text-lg">Step {index + 1}</div>

              <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>

              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
