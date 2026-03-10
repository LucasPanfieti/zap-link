import Header from "./components/Header";
import Hero from "./components/Hero";
import GeneratorCard from "./components/GeneratorCard";
import StatsBar from "./components/StatsBar";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BgGlow from "./components/BgGlow";

export default function Home() {
  return (
    <div className="relative">
      <BgGlow />
      <div className="relative z-10">
        <Header />
        <Hero />
        <GeneratorCard />
        <StatsBar />
        <FAQ />
        <Footer />
      </div>
    </div>
  );
}
