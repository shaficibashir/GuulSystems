import { useState } from 'react';
import AnimatedSection from './AnimatedSection';

const FAQ = () => {
  const faqs = [
    { q: 'How long does a typical project take?', a: 'Small websites: 1–2 weeks. Business systems: 4–8 weeks. Enterprise: timeline agreed after discovery.' },
    { q: 'Do you provide maintenance and support?', a: 'Yes. We offer support retainers with SLAs, monitoring, and ongoing improvements.' },
    { q: 'Can you integrate with our existing systems?', a: 'Absolutely. We integrate with CRMs, payment gateways, messaging, and data sources via secure APIs.' },
    { q: 'What about security and data protection?', a: 'We follow OWASP best practices, encrypt data in transit, and design role-based access and audit trails.' },
    { q: 'Do you build mobile apps?', a: 'Yes. We ship React Native apps and mobile-friendly PWAs depending on your needs.' },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked <span className="text-[#c0ff6b]">Questions</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
          </div>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <AnimatedSection key={index} animation="fade-up" delay={index * 0.05}>
                <div className="border border-[#c0ff6b]/30 rounded-2xl bg-white/5 backdrop-blur-sm overflow-hidden">
                  <button
                    className="w-full text-left px-6 py-4 flex items-center justify-between"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="text-white font-semibold">{item.q}</span>
                    <span className="text-[#c0ff6b]">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-[#d5d5d5]">{item.a}</div>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;



