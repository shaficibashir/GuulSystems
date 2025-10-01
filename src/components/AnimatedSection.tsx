import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'zoom-out' | 'flip';
  delay?: number;
  duration?: number;
  className?: string;
}

const AnimatedSection = ({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 0.6,
  className = '',
}: AnimatedSectionProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1, triggerOnce: true });

  const animationClasses = {
    'fade-up': 'opacity-0 translate-y-20',
    'fade-down': 'opacity-0 -translate-y-20',
    'fade-left': 'opacity-0 translate-x-20',
    'fade-right': 'opacity-0 -translate-x-20',
    'zoom-in': 'opacity-0 scale-75',
    'zoom-out': 'opacity-0 scale-125',
    'flip': 'opacity-0 rotate-x-90',
  };

  const visibleClasses = {
    'fade-up': 'opacity-100 translate-y-0',
    'fade-down': 'opacity-100 translate-y-0',
    'fade-left': 'opacity-100 translate-x-0',
    'fade-right': 'opacity-100 translate-x-0',
    'zoom-in': 'opacity-100 scale-100',
    'zoom-out': 'opacity-100 scale-100',
    'flip': 'opacity-100 rotate-x-0',
  };

  return (
    <div
      ref={ref}
      className={`transition-all ${className} ${
        isVisible ? visibleClasses[animation] : animationClasses[animation]
      }`}
      style={{
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;