import { Target, Eye, Heart, TrendingUp, Shield, Users } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const About = () => {
  const values = [
    { icon: Users, label: 'User-Centric' },
    { icon: TrendingUp, label: 'Innovation' },
    { icon: Shield, label: 'Reliability' },
    { icon: Heart, label: 'Accessibility' },
    { icon: Target, label: 'Excellence' },
    { icon: Eye, label: 'Growth' },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-black to-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#c0ff6b]/5 to-transparent opacity-30"></div>

      <div className="absolute top-20 right-0 w-96 h-96 bg-[#c0ff6b]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#c0ff6b]/5 rounded-full blur-3xl"></div>

      <img
        src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Team collaboration"
        className="absolute top-10 right-10 w-64 h-64 object-cover rounded-3xl opacity-10 blur-sm"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Who <span className="text-[#c0ff6b]">We Are</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={0.2}>
          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg md:text-xl text-[#d5d5d5] leading-relaxed text-center mb-8">
              Guul Systems is a Somali technology company founded in 2025 with a mission to make technology accessible, reliable, and impactful for everyone. Our solutions range from custom-built digital systems to consulting services that help organizations modernize their workflows.
            </p>
            <p className="text-lg md:text-xl text-[#d5d5d5] leading-relaxed text-center">
              Whether you're an individual looking for personal productivity tools or a business in need of scalable software, we've got you covered.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <AnimatedSection animation="fade-right" delay={0.3}>
            <div className="p-8 bg-gradient-to-br from-[#c0ff6b]/10 to-transparent border border-[#c0ff6b]/30 rounded-3xl backdrop-blur-sm hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-105 h-full">
              <div className="flex items-center space-x-4 mb-6">
                <Target className="text-[#c0ff6b]" size={40} />
                <h3 className="text-2xl font-bold text-white">Our Mission</h3>
              </div>
              <p className="text-[#d5d5d5] text-lg leading-relaxed">
                To provide high-quality digital systems that enable efficiency, convenience, and success through technology.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-left" delay={0.3}>
            <div className="p-8 bg-gradient-to-br from-[#c0ff6b]/10 to-transparent border border-[#c0ff6b]/30 rounded-3xl backdrop-blur-sm hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-105 h-full">
              <div className="flex items-center space-x-4 mb-6">
                <Eye className="text-[#c0ff6b]" size={40} />
                <h3 className="text-2xl font-bold text-white">Our Vision</h3>
              </div>
              <p className="text-[#d5d5d5] text-lg leading-relaxed">
                To become the most trusted Somali technology company, known for delivering innovative and scalable systems that transform the way people work and live.
              </p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="zoom-in" delay={0.4}>
          <div className="max-w-4xl mx-auto mb-16 p-8 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Innovation"
              className="absolute top-0 right-0 w-64 h-full object-cover opacity-10"
            />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4">Our Story</h3>
              <p className="text-[#d5d5d5] text-lg leading-relaxed">
                Guul Systems was created to fill the gap between global innovation and local needs in Somalia. We believe technology should not only be advanced but also practical, accessible, and culturally relevant.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <div>
          <AnimatedSection animation="fade-up" delay={0.5}>
            <h3 className="text-3xl font-bold text-white text-center mb-12">
              Our <span className="text-[#c0ff6b]">Core Values</span>
            </h3>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {values.map((value, index) => (
              <AnimatedSection
                key={index}
                animation="zoom-in"
                delay={0.6 + index * 0.1}
              >
                <div className="group p-6 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-2xl hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-110 hover:bg-[#c0ff6b]/10 text-center h-full">
                  <value.icon className="text-[#c0ff6b] mx-auto mb-3 group-hover:scale-110 transition-transform" size={36} />
                  <div className="text-white font-semibold text-sm">{value.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;