import AnimatedSection from './AnimatedSection';

const Industries = () => {
  const sectors = [
    { title: 'Government & Public Sector', description: 'e-Services, registries, licensing, transparency dashboards, and citizen portals.' },
    { title: 'Healthcare', description: 'EHR, appointments, telemedicine portals, pharmacy inventory, and analytics.' },
    { title: 'Education', description: 'LMS, attendance, grading, parent portals, and campus management.' },
    { title: 'Retail & eCommerce', description: 'Point of sale, inventory, delivery tracking, and online storefronts.' },
    { title: 'Finance & Fintech', description: 'KYC, secure onboarding, transaction dashboards, and reporting.' },
    { title: 'Custom Systems', description: 'We can build any custom system tailored to your workflow.' },
    { title: 'Restaurants', description: 'Online ordering, reservations, kitchen display, delivery, and POS.' },
    { title: 'NGOs & Nonprofits', description: 'Program tracking, case management, and impact reporting.' },
  ];

  return (
    <section id="industries" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Industries <span className="text-[#c0ff6b]">We Serve</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
            <p className="text-lg text-[#d5d5d5] max-w-3xl mx-auto mt-6">
              Deep domain experience to deliver practical, high-impact solutions.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sectors.map((s, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index * 0.1}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-105 h-full">
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-[#d5d5d5] leading-relaxed">{s.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;



