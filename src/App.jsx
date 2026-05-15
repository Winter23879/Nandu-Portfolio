import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Works from "./components/Works";
import About from "./components/About";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <div className="bg-black text-white selection:bg-accent selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <div className="section-divider" />
          <Services />
          <div className="section-divider" />
          <Works />
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <Contact />
        </main>
      </div>
    </SmoothScroll>
  );
}

export default App;
