import { useEffect, useRef } from "react";
import gsap from "gsap";
import { personalData } from "../data";

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.5 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl"
    >
      <div className="glass-card px-10 py-5 flex items-center justify-between border-white/5 bg-white/[0.03] backdrop-blur-2xl shadow-2xl">
        <div className="text-2xl font-black font-syne tracking-tighter hover:text-accent transition-colors cursor-pointer">
          {personalData.name.split(" ")[0]}
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["Services", "Works", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer">
          Hire Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
