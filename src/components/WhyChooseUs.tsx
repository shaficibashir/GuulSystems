import { MapPin, Globe, TrendingUp, DollarSign } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: MapPin,
      title: 'Local Understanding',
      description: 'We know the Somali market and its unique challenges intimately.',
    },
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'We apply international best practices in design and security.',
    },
    {
      icon: TrendingUp,
      title: 'Scalability',
      description: 'From small businesses to enterprises, our systems grow with you.',
    },
    {
      icon: DollarSign,
      title: 'Affordability',
      description: 'High-quality solutions at competitive prices for all.',
    },
  ];

  const targets = [
    {
      title: 'Individuals',
      description: 'Tools that make daily life and work easier',
      gradient: 'from-[#c0ff6b]/20 to-transparent',
    },
    {
      title: 'Small Businesses',
      description: 'Affordable solutions that improve efficiency',
      gradient: 'from-[#c0ff6b]/15 to-transparent',
    },
    {
      title: 'Corporations & NGOs',
      description: 'Scalable, secure, and reliable systems for growth',
      gradient: 'from-[#c0ff6b]/15 to-transparent',
    },
    {
      title: 'Government & Institutions',
      description: 'Systems that digitize services and improve transparency',
      gradient: 'from-[#c0ff6b]/20 to-transparent',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#c0ff6b]">Guul Systems</span>
          </h2>
          <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group text-center p-8 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl hover:border-[#c0ff6b]/50 transition-all duration-300 hover:scale-105 hover:bg-[#c0ff6b]/5"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-[#c0ff6b]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#c0ff6b]/20 transition-all duration-300 group-hover:scale-110">
                <reason.icon className="text-[#c0ff6b]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-[#d5d5d5] leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Who We <span className="text-[#c0ff6b]">Serve</span>
            </h3>
            <p className="text-[#d5d5d5] text-lg">Solutions designed for every scale and sector</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {targets.map((target, index) => (
              <div
                key={index}
                className={`p-8 bg-gradient-to-br ${target.gradient} border border-[#c0ff6b]/30 rounded-2xl hover:border-[#c0ff6b]/60 transition-all duration-300 hover:scale-105`}
              >
                <h4 className="text-2xl font-bold text-[#c0ff6b] mb-3">{target.title}</h4>
                <p className="text-[#d5d5d5] text-lg">{target.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;