import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personalData } from "../data";
import SplitType from "split-type";

const About = () => {
  const textRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const split = new SplitType(textRef.current, { types: "words" });
    
    gsap.fromTo(split.words, 
      { opacity: 0.4, y: 10 },
      {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 80%",
          scrub: 1,
        },
        opacity: 1,
        y: 0,
        stagger: 0.1,
      }
    );

    return () => split.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 bg-surface/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-accent uppercase tracking-[0.3em] text-sm font-bold mb-12">
          {personalData.about.title}
        </h2>
        
        <p 
          ref={textRef}
          className="text-3xl md:text-5xl font-syne leading-tight mb-16"
        >
          {personalData.about.description}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {personalData.about.skills.map((skill, index) => (
            <span 
              key={index}
              className="px-6 py-3 rounded-full border border-white/10 text-sm font-outfit opacity-60 hover:opacity-100 hover:border-accent hover:text-accent transition-all cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
