import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Downloads from "./components/Downloads";
import Features from "./components/Features";
import ComparisonTable from "./components/ComparisonTable";
import OpenSourceCTA from "./components/OpenSourceCTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Navbar />
        <Hero />
        <Downloads />
        <Features />
        <ComparisonTable />
        <OpenSourceCTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;