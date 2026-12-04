import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AtmosphericDivider from "./components/AtmosphericDivider";
import PillarsSection from "./components/PillarsSection";
import EventsSection from "./components/EventsSection";
import TeamSection from "./components/TeamSection";
import JoinContactSection from "./components/JoinContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#24201C] text-[#EDE6D8] selection:bg-[#EDE6D8] selection:text-[#24201C]">
      <Navbar />
      <main>
        <Hero />
        <AtmosphericDivider quote="Constellations are not inherent to the sky — they are constructed between distant points to create continuity." />
        <PillarsSection />
        <EventsSection />
        <AtmosphericDivider quote="Inside the observatory: ideas form, dissolve, and assemble into lasting structures." />
        <TeamSection />
        <JoinContactSection />
      </main>
      <Footer />
    </div>
  );
}
