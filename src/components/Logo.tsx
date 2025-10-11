import React from 'react';

interface LogoProps {
  variant?: 'default' | 'white';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ variant = 'default', className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-10 w-auto',
    md: 'h-16 w-auto',
    lg: 'h-20 w-auto'
  };

  const logoClasses = variant === 'white' 
    ? `${sizeClasses[size]} ${className} brightness-0 invert` 
    : `${sizeClasses[size]} ${className}`;

  return (
    <img 
      src="/src/guul logo-02.png" 
      alt="Guul Systems Logo" 
      className={logoClasses}
    />
  );
};

export default Logo;