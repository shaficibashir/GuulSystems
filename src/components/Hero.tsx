import { ArrowRight, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import ParticleBackground from './ParticleBackground';
import FloatingElements from './FloatingElements';
import MorphingSVG from './MorphingSVG';
import GlitchText from './GlitchText';

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c0ff6b]/5 via-transparent to-[#c0ff6b]/5"></div>

        <ParticleBackground />
        <FloatingElements />
        <MorphingSVG />

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c0ff6b]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#c0ff6b]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c0ff6b" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className={`relative z-10 max-w-7xl mx-auto px-6 text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#c0ff6b]/10 border border-[#c0ff6b]/30 rounded-full mb-8 backdrop-blur-sm neon-border">
          <Sparkles className="text-[#c0ff6b] animate-pulse" size={20} />
          <span className="text-[#c0ff6b] text-sm font-medium">Smart Systems for Everyone</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          <GlitchText text="Empowering Somalia with" />
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#c0ff6b] to-[#a8e055] text-glow">
            Smart Digital Systems
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-[#d5d5d5] mb-12 max-w-4xl mx-auto leading-relaxed">
          From individuals to organizations, we design reliable, innovative, and user-friendly platforms that simplify life and boost productivity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="group px-8 py-4 bg-[#c0ff6b] text-black font-semibold rounded-full hover:bg-[#a8e055] transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#c0ff6b]/50 neon-border flex items-center space-x-2"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-[#c0ff6b] text-[#c0ff6b] font-semibold rounded-full hover:bg-[#c0ff6b] hover:text-black transition-all duration-300 hover:scale-110 neon-border"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { number: '50+', label: 'Projects Delivered' },
            { number: '20+', label: 'Organizations Served' },
            { number: '100%', label: 'Focus on User Experience' },
          ].map((stat, index) => (
            <div
              key={index}
              className="p-6 glass-morphism rounded-2xl hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-110 neon-border group"
            >
              <div className="text-4xl font-bold text-[#c0ff6b] mb-2 text-glow group-hover:scale-110 transition-transform">{stat.number}</div>
              <div className="text-[#d5d5d5]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#c0ff6b]/50 rounded-full flex items-start justify-center p-2 neon-border">
          <div className="w-1.5 h-3 bg-[#c0ff6b] rounded-full shadow-[0_0_10px_#c0ff6b]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;