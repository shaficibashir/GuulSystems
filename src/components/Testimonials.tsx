import { Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Testimonials = () => {
  const quotes = [
    {
      name: 'Amina H.',
      role: 'Operations Director, City Clinic',
      text: 'Guul Systems delivered exactly what we needed—patient flows are smoother and staff love the new system.'
    },
    {
      name: 'Mohamed A.',
      role: 'Principal, Horizon Academy',
      text: 'Our teachers and parents finally have a central platform. The rollout was fast and well-managed.'
    },
    {
      name: 'Layla S.',
      role: 'CEO, RetailHub',
      text: 'Inventory mistakes dropped dramatically. The dashboards give us clarity every day.'
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What <span className="text-[#c0ff6b]">Clients Say</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((q, index) => (
            <AnimatedSection key={index} animation="zoom-in" delay={index * 0.1}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl hover:border-[#c0ff6b]/50 transition-all duration-300 h-full">
                <Quote className="text-[#c0ff6b] mb-4" />
                <p className="text-[#d5d5d5] mb-6 leading-relaxed">“{q.text}”</p>
                <div className="text-white font-semibold">{q.name}</div>
                <div className="text-[#a0a0a0] text-sm">{q.role}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;



