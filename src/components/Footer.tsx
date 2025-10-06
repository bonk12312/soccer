import { Twitter, Trophy } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-cyan-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Soccer Gamble
            </span>
          </div>

          <div className="flex items-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
            <a
              href="https://twitter.com/soccer_gamble"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
            >
              <Twitter className="w-4 h-4" />
              Follow Us
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          © 2025 Soccer Gamble. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
