import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TeamSection from "./components/TeamSection";
import MontageSection from "./components/Montage";
import HighlightReelSection from "./components/HightlightSection";
import JoinTheStorySection from "./components/Join";

const App = () => {
  return (
    <div className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <TeamSection />
      <MontageSection />
      <HighlightReelSection />
      <JoinTheStorySection />
    </div>
  );
};

export default App;
