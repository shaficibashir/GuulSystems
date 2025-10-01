import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', message: '' });

    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      content: 'Mogadishu, Somalia',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+252 XX XXX XXXX',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@guulsystems.com',
    },
    {
      icon: Globe,
      title: 'Website',
      content: 'www.guulsystems.com',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-[#c0ff6b]">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-[#c0ff6b] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-[#d5d5d5] max-w-2xl mx-auto">
            Let's build your next digital solution together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-2xl hover:border-[#c0ff6b]/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-[#c0ff6b]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-[#c0ff6b]" size={24} />
                    </div>
                    <div>
                      <div className="text-[#656565] text-sm mb-1">{info.title}</div>
                      <div className="text-white font-semibold">{info.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-[#c0ff6b]/10 to-transparent border border-[#c0ff6b]/30 rounded-3xl">
              <h4 className="text-xl font-bold text-white mb-4">Ready to get started?</h4>
              <p className="text-[#d5d5d5] leading-relaxed">
                Whether you need a custom system, consultation, or just want to learn more about how we can help, we're here to listen and provide solutions tailored to your needs.
              </p>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-[#c0ff6b]/20 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[#d5d5d5] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/50 border border-[#656565] rounded-xl text-white focus:border-[#c0ff6b] focus:outline-none transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[#d5d5d5] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/50 border border-[#656565] rounded-xl text-white focus:border-[#c0ff6b] focus:outline-none transition-colors duration-300"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-[#d5d5d5] mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/50 border border-[#656565] rounded-xl text-white focus:border-[#c0ff6b] focus:outline-none transition-colors duration-300"
                  placeholder="+252 XX XXX XXXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[#d5d5d5] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-black/50 border border-[#656565] rounded-xl text-white focus:border-[#c0ff6b] focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-[#c0ff6b]/10 border border-[#c0ff6b]/30 rounded-xl text-[#c0ff6b]">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-[#c0ff6b] text-black font-semibold rounded-xl hover:bg-[#a8e055] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#c0ff6b]/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;