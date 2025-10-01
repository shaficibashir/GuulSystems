import { useEffect, useRef } from 'react';

const MorphingSVG = () => {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const shapes = [
      'M50,20 Q80,50 50,80 Q20,50 50,20',
      'M50,20 L80,80 L20,80 Z',
      'M50,30 Q70,50 50,70 Q30,50 50,30',
      'M30,30 L70,30 L70,70 L30,70 Z',
    ];

    let currentShapeIndex = 0;

    const morphShape = () => {
      currentShapeIndex = (currentShapeIndex + 1) % shapes.length;
      path.setAttribute('d', shapes[currentShapeIndex]);
    };

    const interval = setInterval(morphShape, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <svg
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-10"
      width="500"
      height="500"
      viewBox="0 0 100 100"
    >
      <defs>
        <linearGradient id="morphGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c0ff6b" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#a8e055" stopOpacity="0.3" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        ref={pathRef}
        d="M50,20 Q80,50 50,80 Q20,50 50,20"
        fill="url(#morphGradient)"
        stroke="#c0ff6b"
        strokeWidth="2"
        filter="url(#glow)"
        className="transition-all duration-1000 ease-in-out"
      />
    </svg>
  );
};

export default MorphingSVG;