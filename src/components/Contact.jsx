import { useEffect, useRef } from "react";
import gsap from "gsap";
import { personalData } from "../data";
import { Code, Send, User, Camera, ArrowUpRight } from "lucide-react";

const Contact = () => {
  const buttonRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    
    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = button.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);

      gsap.to(button, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const onMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    button.addEventListener("mousemove", onMouseMove);
    button.addEventListener("mouseleave", onMouseLeave);

    return () => {
      button.removeEventListener("mousemove", onMouseMove);
      button.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <footer id="contact" className="py-32 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-5xl md:text-9xl font-syne font-bold mb-16 tracking-tighter">
          Let's talk.
        </h2>
        
        <div className="flex flex-col items-center gap-12">
          <div ref={buttonRef} className="magnetic-area">
            <a 
              href={`mailto:${personalData.email}`}
              className="w-40 h-40 md:w-60 md:h-60 bg-accent rounded-full flex items-center justify-center text-xl md:text-3xl font-bold hover:scale-110 transition-transform duration-500"
            >
              Contact <ArrowUpRight className="ml-2" />
            </a>
          </div>

          <div className="flex gap-8">
             <User className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
             <Send className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
             <Camera className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
             <Code className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
          </div>

          <div className="mt-20 pt-12 border-t border-white/5 w-full flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-sm font-outfit">
             <p>© 2026 {personalData.name}. All rights reserved.</p>
             <p>Built with React, GSAP & Lenis</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
