import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Palette, Layers, Zap, Fingerprint } from "lucide-react";
import { personalData } from "../data";

const icons = {
  Palette,
  Strategy: Layers,
  Zap,
  Fingerprint,
};

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    gsap.fromTo(cards, 
      { y: 60, opacity: 0 },
      {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-32 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl mb-4">My Services</h2>
          <p className="opacity-60 max-w-xl mx-auto font-outfit">
            Turning complex problems into elegant digital solutions through strategic design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {personalData.services.map((service, index) => {
            const Icon = icons[service.icon] || Palette;
            return (
              <div
                key={service.id}
                ref={(el) => (cardsRef.current[index] = el)}
                className="glass-card p-10 group hover:bg-accent/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer border-white/5"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500 border border-accent/20">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="opacity-60 text-sm leading-relaxed font-outfit group-hover:opacity-100 transition-opacity">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
