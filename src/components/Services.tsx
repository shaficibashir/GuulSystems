import { Smartphone, Headphones, Radio, Brain } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import Card3D from './Card3D';

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'Build Websites & Mobile Apps',
      description:
        'We design and develop modern, responsive web and mobile applications that are fast, secure, and easy to use. Our team ships pixel-perfect interfaces with robust backends, optimized for real-world performance and accessibility.',
      examples: 'Marketing sites, dashboards, admin portals, e‑commerce, PWAs, React Native apps',
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Headphones,
      title: 'ICT Consulting & Support',
      description:
        'We provide practical technology guidance and hands-on support so your systems stay reliable and aligned with business goals. From audits to migration planning, we deliver clear action plans and ongoing assistance.',
      examples: 'IT audits, infrastructure reviews, security hardening, cloud migrations, SLAs, helpdesk',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Radio,
      title: 'IoT (Internet of Things) Solutions',
      description:
        'We connect devices, sensors, and gateways to capture real‑time data and act on it. Our IoT stacks are built for reliability from the field to the cloud, with monitoring, alerting, and visual dashboards.',
      examples: 'Sensor networks, MQTT pipelines, telemetry storage, alerts, field & ops dashboards',
      image: 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Brain,
      title: 'AI & Automation Systems',
      description:
        'We streamline workflows using AI models and automation—reducing manual work and unlocking insights. We integrate with your existing tools and build custom pipelines that are safe, auditable, and maintainable.',
      examples: 'Document processing, chat assistants, predictive analytics, workflow automation, RPA',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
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