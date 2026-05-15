import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import { personalData } from "../data";

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const title = new SplitType(titleRef.current, { types: "chars,words" });
    const subtitle = new SplitType(subtitleRef.current, { types: "lines" });

    const tl = gsap.timeline();

    tl.from(title.chars, {
      y: 100,
      opacity: 0,
      stagger: 0.02,
      duration: 1,
      ease: "power4.out",
    })
    .from(subtitle.lines, {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.5");

    // Parallax effect on mouse move
    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 20;
      const y = (clientY - window.innerHeight / 2) / 20;

      gsap.to(containerRef.current, {
        rotateY: x,
        rotateX: -y,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      title.revert();
      subtitle.revert();
    };
  }, []);

  return (
    <section className="relative pt-64 pb-32 overflow-hidden px-6 flex flex-col items-center min-h-screen justify-center">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full -z-10 animate-pulse delay-700" />
      <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-white/5 blur-[80px] rounded-full -z-10" />
      
      {/* Side UI elements */}
      <div className="hidden lg:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col gap-6 z-40 opacity-30 hover:opacity-100 transition-opacity">
        <div className="w-[1px] h-20 bg-white mx-auto" />
        <span className="[writing-mode:vertical-lr] uppercase tracking-[0.3em] text-[10px] font-bold">Follow Me</span>
      </div>

      <div className="hidden lg:flex fixed right-10 bottom-10 flex-col items-center gap-6 z-40 opacity-30">
        <span className="[writing-mode:vertical-lr] uppercase tracking-[0.3em] text-[10px] font-bold animate-bounce">Scroll Down</span>
        <div className="w-[1px] h-20 bg-white" />
      </div>
      
      <div ref={containerRef} className="max-w-6xl mx-auto perspective-1000 flex flex-col items-center gap-16 md:gap-24">
        <div className="flex flex-col items-center gap-12">
          <h1 
            ref={titleRef} 
            className="text-5xl md:text-[clamp(4.5rem,11vw,10rem)] font-syne font-bold leading-[0.95] tracking-tighter text-center max-w-5xl"
          >
            {personalData.hero.title}
          </h1>
          
          <p 
            ref={subtitleRef} 
            className="text-xl md:text-3xl opacity-70 max-w-2xl font-outfit leading-relaxed text-center"
          >
            {personalData.hero.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <a 
            href="#works" 
            className="bg-white text-black px-10 py-5 rounded-full font-bold hover:scale-105 transition-all duration-300 shadow-lg shadow-white/5"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="border border-white/20 bg-white/5 backdrop-blur-sm px-10 py-5 rounded-full font-bold hover:bg-white/10 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Hero Bottom Ticker */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden py-10 opacity-10 border-t border-white/5 whitespace-nowrap">
        <div className="inline-block animate-marquee">
          {Array(10).fill(" UI/UX DESIGNER • STRATEGY • PRODUCT DESIGN • INTERACTION • ").map((text, i) => (
            <span key={i} className="text-4xl md:text-6xl font-syne font-black uppercase mx-4">{text}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
