import { Code, Database, Sparkles, Zap, Cpu, Wifi } from 'lucide-react';

const FloatingElements = () => {
  const elements = [
    { icon: Code, delay: 0, duration: 20, x: '10%', y: '20%' },
    { icon: Database, delay: 2, duration: 25, x: '85%', y: '15%' },
    { icon: Sparkles, delay: 4, duration: 22, x: '20%', y: '70%' },
    { icon: Zap, delay: 1, duration: 23, x: '90%', y: '60%' },
    { icon: Cpu, delay: 3, duration: 24, x: '15%', y: '45%' },
    { icon: Wifi, delay: 5, duration: 21, x: '75%', y: '80%' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((element, index) => {
        const Icon = element.icon;
        return (
          <div
            key={index}
            className="absolute animate-float"
            style={{
              left: element.x,
              top: element.y,
              animationDelay: `${element.delay}s`,
              animationDuration: `${element.duration}s`,
            }}
          >
            <div className="relative group">
              <Icon
                className="text-[#c0ff6b] opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                size={32}
              />
              <div className="absolute inset-0 bg-[#c0ff6b] blur-xl opacity-20"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FloatingElements;