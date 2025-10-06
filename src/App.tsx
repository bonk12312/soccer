import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MatchBanner from './components/MatchBanner';
import HowItWorks from './components/HowItWorks';
import Leaderboard from './components/Leaderboard';
import PredictionForm from './components/PredictionForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-['Inter',sans-serif]">
      <Navbar />
      <MatchBanner />
      <Hero />
      <HowItWorks />
      <Leaderboard />
      <PredictionForm />
      <Footer />
    </div>
  );
}

export default App;
