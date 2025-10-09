import AnimatedSection from './AnimatedSection';

const Process = () => {
  const steps = [
    {
      label: '1. Discover & Strategize',
      title: 'Discover & Strategize',
      description: 'We understand your goals, challenges, and tech needs to define success.',
      examples: 'IT audits, system requirements, IoT feasibility studies, AI opportunity assessment',
    },
    {
      label: '2. Plan & Design',
      title: 'Plan & Design',
      description: 'We create clear blueprints, wireframes, and workflows tailored to your solution.',
      examples: 'UX/UI design for apps, IoT dashboards, automation workflows',
    },
    {
      label: '3. Build & Implement',
      title: 'Build & Implement',
      description: 'We develop your solution iteratively, with regular demos for feedback.',
      examples: 'Web/mobile apps, IoT systems, AI tools, automated processes',
    },
    {
      label: '4. Test & Secure',
      title: 'Test & Secure',
      description: 'We ensure functionality, performance, and security across all devices and systems.',
      examples: 'QA testing, load/performance checks, security audits',
    },
    {
      label: '5. Launch & Train',
      title: 'Launch & Train',
      description: 'We deploy your solution and empower your team to use it effectively.',
      examples: 'App release, IoT system setup, automation handover, staff training',
    },
    {
      label: '6. Evolve & Optimize',
      title: 'Evolve & Optimize',
      description: 'We provide ongoing support, monitor performance, and roll out improvements.',
      examples: 'Feature updates, AI model tuning, workflow optimization, analytics-driven enhancements',
    },
  ];

  return (
    <section id="process" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-[#c0ff6b]">Process</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
            <p className="text-lg text-[#d5d5d5] max-w-3xl mx-auto mt-6">
              A clear, collaborative timeline from idea to launch and beyond.
            </p>
          </div>
        </AnimatedSection>

        <div className="relative max-w-5xl mx-auto">
          {/* Center vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#c0ff6b] to-transparent opacity-60"></div>

          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <AnimatedSection key={index} animation="fade-up" delay={index * 0.08}>
                <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
                  {/* Timeline node */}
                  <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-4 h-4 rounded-full bg-[#c0ff6b] shadow-[0_0_0_6px_rgba(192,255,107,0.15)]"></div>
                  </div>

                  {/* Side A: meta/label */}
                  <div className={isEven ? 'text-right md:pr-12 order-2 md:order-1' : 'text-left md:pl-12 order-2 md:order-2'}>
                    <span className="text-[#a0a0a0] text-sm">{step.label}</span>
                  </div>

                  {/* Side B: content box */}
                  <div className={isEven ? 'order-1 md:order-2' : 'order-1 md:order-1'}>
                    <div className="p-6 md:p-8 bg-white/5 border border-[#c0ff6b]/20 rounded-2xl transition-all duration-300 hover:border-[#c0ff6b]/50 hover:translate-y-[-2px]">
                      <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-[#d5d5d5] leading-relaxed">{step.description}</p>
                      {step.examples && (
                        <p className="text-[#a0a0a0] mt-3 text-sm"><span className="text-[#c0ff6b] font-medium">Examples:</span> {step.examples}</p>
                      )}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;



