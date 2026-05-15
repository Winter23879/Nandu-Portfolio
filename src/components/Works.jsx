import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personalData } from "../data";
import { ExternalLink } from "lucide-react";

const Works = () => {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((item) => {
      gsap.fromTo(item, 
        { scale: 0.9, opacity: 0 },
        {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        }
      );
    });
  }, []);

  return (
    <section id="works" ref={sectionRef} className="py-40 px-6 relative overflow-hidden">
      {/* Background Section Title */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[20vw] font-syne font-black text-white/[0.02] pointer-events-none select-none leading-none">
        PROJECTS
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-7xl mb-6">Selected Works</h2>
            <p className="opacity-60 text-lg font-outfit">
              A collection of projects that showcase my passion for detail and user experience.
            </p>
          </div>
          <div className="text-accent font-bold tracking-widest text-xs uppercase border-b-2 border-accent pb-2">
            View All Projects
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {personalData.projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => (itemsRef.current[index] = el)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl mb-8">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black scale-50 group-hover:scale-100 transition-transform duration-500 delay-100">
                      <ExternalLink size={24} />
                   </div>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-3xl mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="opacity-50 uppercase tracking-widest text-xs font-outfit">
                    {project.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
