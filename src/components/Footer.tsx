import { Github, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Process', href: '#process' },
      { label: 'Industries', href: '#industries' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Contact', href: '#contact' },
    ],
    services: [
      { label: 'Web & Mobile Apps', href: '#services' },
      { label: 'Automation & Integrations', href: '#services' },
      { label: 'IoT & Monitoring', href: '#services' },
      { label: 'Consulting & Support', href: '#services' },
      { label: 'FAQ', href: '#faq' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-black border-t border-[#c0ff6b]/20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#c0ff6b]/5 to-transparent opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-[#c0ff6b] mb-4">Guul Systems</h3>
            <p className="text-[#d5d5d5] mb-6 leading-relaxed">
              Smart Systems for Everyone. Empowering Somalia through innovative digital solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/5 border border-[#c0ff6b]/30 rounded-lg flex items-center justify-center hover:bg-[#c0ff6b] hover:border-[#c0ff6b] transition-all duration-300 hover:scale-110 group"
                >
                  <social.icon className="text-[#c0ff6b] group-hover:text-black transition-colors" size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#d5d5d5] hover:text-[#c0ff6b] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-[#d5d5d5]">
              <li>Mogadishu, Somalia</li>
              <li>+252 XX XXX XXXX</li>
              <li>info@guulsystems.com</li>
              <li>www.guulsystems.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#c0ff6b]/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#656565] text-sm">
              {currentYear} Guul Systems. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-[#656565] hover:text-[#c0ff6b] transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-[#656565] hover:text-[#c0ff6b] transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c0ff6b] to-transparent"></div>
    </footer>
  );
};

export default Footer;