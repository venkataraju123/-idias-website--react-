import HeroHeader from "./components/HeroHeader";
import Volumes from "./components/Volumes";
import Quote from "./components/Quote";
import Team from "./components/Team";
import VizagGlobe from "./components/VizagGlobe";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CountdownTimer from "./components/CountdownTimer";
import "./index.css";

export default function App() {
  return (
    <>
      <HeroHeader />
      <main>
        <Volumes />
        <Quote />
        <Team />
        <VizagGlobe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
