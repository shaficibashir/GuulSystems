import { useState, useEffect } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText = ({ text, className = '' }: GlitchTextProps) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative inline-block ${className}`}>
      <span className={`relative z-10 ${isGlitching ? 'animate-glitch' : ''}`}>
        {text}
      </span>
      {isGlitching && (
        <>
          <span
            className="absolute top-0 left-0 text-[#c0ff6b] opacity-70"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
              transform: 'translate(-2px, -2px)',
              textShadow: '2px 0 #c0ff6b',
            }}
          >
            {text}
          </span>
          <span
            className="absolute top-0 left-0 text-[#c0ff6b] opacity-70"
            style={{
              clipPath: 'polygon(0 60%, 100% 60%, 100% 100%, 0 100%)',
              transform: 'translate(2px, 2px)',
              textShadow: '-2px 0 #c0ff6b',
            }}
          >
            {text}
          </span>
        </>
      )}
    </div>
  );
};

export default GlitchText;