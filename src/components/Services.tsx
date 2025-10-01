import { Boxes, Smartphone, Workflow, Headphones } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import Card3D from './Card3D';

const Services = () => {
  const services = [
    {
      icon: Boxes,
      title: 'Custom Digital Systems',
      description: 'End-to-end development of tailored platforms for schools, hospitals, businesses, NGOs, and government.',
      examples: 'ERP modules, e-services, case management, billing, e-commerce',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Smartphone,
      title: 'Web & Mobile Applications',
      description: 'Clean, intuitive, performant apps for the web and mobile, built with accessibility in mind.',
      examples: 'React web apps, PWAs, React Native mobile apps, dashboards',
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Workflow,
      title: 'Automation & Integrations',
      description: 'Connect systems and automate repetitive work with reliable APIs and workflows.',
      examples: 'Payments, messaging, document e-sign, workflow automation',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Headphones,
      title: 'Consulting, Security & Support',
      description: 'Strategy, audits, and ongoing support—delivered with clear documentation and training.',
      examples: 'Digital transformation, migrations, RBAC, 2FA, SLAs, training',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Boxes,
      title: 'IoT & Smart Monitoring',
      description: 'From sensors to dashboards, we turn real-world signals into actionable insights.',
      examples: 'MQTT gateways, telemetry storage, alerting, field dashboards',
      image: 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c0ff6b] to-transparent"></div>
      </div>

      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c0ff6b]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimatedSection animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-[#c0ff6b] text-glow">Services</span>
            </h2>
            <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full shadow-[0_0_10px_#c0ff6b]"></div>
            <p className="text-lg text-[#d5d5d5] max-w-3xl mx-auto mt-6">
              We offer comprehensive technology solutions tailored to meet your unique needs
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={index}
              animation={index % 2 === 0 ? 'fade-right' : 'fade-left'}
              delay={index * 0.2}
            >
              <Card3D>
              <div className="group p-8 bg-gradient-to-br from-white/5 to-transparent border border-[#656565] rounded-3xl hover:border-[#c0ff6b] transition-all duration-500 hover:shadow-2xl hover:shadow-[#c0ff6b]/20 h-full relative overflow-hidden neon-border">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute top-0 right-0 w-40 h-full object-cover opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  <div className="mb-6 relative">
                    <div className="w-16 h-16 bg-[#c0ff6b]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#c0ff6b]/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 neon-border">
                      <service.icon className="text-[#c0ff6b]" size={32} />
                    </div>
                    <div className="absolute top-0 left-0 w-16 h-16 bg-[#c0ff6b]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 -z-10"></div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#c0ff6b] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#d5d5d5] mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-[#656565]/30">
                    <p className="text-sm text-[#656565] mb-2">Examples:</p>
                    <p className="text-[#d5d5d5] text-sm">{service.examples}</p>
                  </div>
                </div>
              </div>
              </Card3D>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;