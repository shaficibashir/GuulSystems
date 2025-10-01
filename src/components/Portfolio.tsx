import { GraduationCap, Heart, ShoppingCart } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      icon: GraduationCap,
      title: 'Educational Systems',
      description: 'School management platforms enabling digital learning, attendance tracking, and grade management.',
      tags: ['Education', 'Management', 'Digital Learning'],
    },
    {
      icon: Heart,
      title: 'Healthcare Solutions',
      description: 'Appointment booking and patient record systems for improved healthcare delivery.',
      tags: ['Healthcare', 'Booking', 'Records'],
    },
    {
      icon: ShoppingCart,
      title: 'Business Solutions',
      description: 'POS systems for retail shops and e-commerce stores with inventory management.',
      tags: ['Retail', 'E-commerce', 'POS'],
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#c0ff6b]/5 via-transparent to-[#c0ff6b]/5 opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#c0ff6b]">Portfolio</span>
          </h2>
          <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-[#d5d5d5] max-w-3xl mx-auto">
            Real solutions delivered to real clients across various industries
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-white/5 to-transparent border border-[#656565] rounded-3xl overflow-hidden hover:border-[#c0ff6b] transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#c0ff6b]/20"
            >
              <div className="p-8">
                <div className="mb-6 relative">
                  <div className="w-20 h-20 bg-[#c0ff6b]/10 rounded-3xl flex items-center justify-center group-hover:bg-[#c0ff6b]/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <project.icon className="text-[#c0ff6b]" size={40} />
                  </div>
                  <div className="absolute top-0 left-0 w-20 h-20 bg-[#c0ff6b]/30 rounded-3xl blur-2xl -z-10"></div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#c0ff6b] transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-[#d5d5d5] mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-[#c0ff6b]/10 border border-[#c0ff6b]/30 text-[#c0ff6b] text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-2 bg-gradient-to-r from-transparent via-[#c0ff6b] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#d5d5d5] text-lg mb-6">
            Ready to see what we can build for you?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-[#c0ff6b] text-black font-semibold rounded-full hover:bg-[#a8e055] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#c0ff6b]/50"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;