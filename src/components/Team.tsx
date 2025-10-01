import AnimatedSection from './AnimatedSection';

const Team = () => {
  const members = [
    { name: 'Shafie Bashir', role: 'Founder & Lead Engineer', bio: 'Full‑stack engineer focused on usable systems and measurable outcomes.' },
    { name: 'Ayan M.', role: 'Product Designer', bio: 'Designs intuitive interfaces and inclusive user journeys.' },
    { name: 'Khalid O.', role: 'Solutions Architect', bio: 'Plans scalable architectures and integrations with security in mind.' },
    { name: 'Nimco A.', role: 'Project Manager', bio: 'Keeps delivery tight with agile practices and clear communication.' },
  ];

  return (
    <section id="team" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Meet the <span className="text-[#c0ff6b]">Team</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((m, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index * 0.1}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl hover:border-[#c0ff6b]/50 transition-all duration-300 h-full">
                <div className="w-20 h-20 rounded-full bg-[#c0ff6b]/10 border border-[#c0ff6b]/30 mb-4"></div>
                <div className="text-white font-semibold text-lg">{m.name}</div>
                <div className="text-[#c0ff6b] text-sm mb-2">{m.role}</div>
                <p className="text-[#d5d5d5] text-sm leading-relaxed">{m.bio}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;



