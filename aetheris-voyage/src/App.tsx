import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CinematicText from "./components/CinematicText";
import Metrics from "./components/Metrics";
import Technology from "./components/Technology";
import Architecture from "./components/Architecture";
import Footer from "./components/Footer";

function App() {
  const [entranceComplete, setEntranceComplete] = useState(false);

  return (
    <div style={{ fontFamily: '"Space Mono", monospace' }}>
      <Navbar entranceComplete={entranceComplete} />
      <Hero onEntranceComplete={() => setEntranceComplete(true)} />
      <CinematicText />
      <Metrics />
      <Technology />
      <Architecture />
      <Footer />
    </div>
  );
}

export default App;
