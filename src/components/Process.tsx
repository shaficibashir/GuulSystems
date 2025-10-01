import { ClipboardCheck, Lightbulb, PencilRuler, Code, ServerCog, Rocket } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Process = () => {
  const steps = [
    {
      icon: Lightbulb,
      title: 'Discovery & Consultation',
      description: 'We listen to your goals, challenges, and constraints to define what success looks like.'
    },
    {
      icon: PencilRuler,
      title: 'Planning & UX Design',
      description: 'We map user journeys, wireframes, and system architecture for clarity and feasibility.'
    },
    {
      icon: Code,
      title: 'Agile Implementation',
      description: 'We deliver in sprints with frequent demos so you can see progress and give feedback.'
    },
    {
      icon: ServerCog,
      title: 'Testing & Hardening',
      description: 'Automated and manual testing across devices, security reviews, and performance tuning.'
    },
    {
      icon: ClipboardCheck,
      title: 'Deployment & Training',
      description: 'We handle release, documentation, and upskilling your team to operate confidently.'
    },
    {
      icon: Rocket,
      title: 'Support & Iteration',
      description: 'Post-launch support, analytics-driven improvements, and new feature rollouts.'
    }
  ];

  return (
    <section id="process" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#c0ff6b]/5 via-transparent to-[#c0ff6b]/5 opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-[#c0ff6b]">Process</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
            <p className="text-lg text-[#d5d5d5] max-w-3xl mx-auto mt-6">
              Transparent, collaborative, and outcomes-focused delivery from day one.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <AnimatedSection key={index} animation="zoom-in" delay={index * 0.1}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-105">
                <div className="w-16 h-16 mb-6 bg-[#c0ff6b]/10 rounded-2xl flex items-center justify-center">
                  <step.icon className="text-[#c0ff6b]" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-[#d5d5d5] leading-relaxed">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;



