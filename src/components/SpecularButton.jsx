import React, { useRef, useState, useEffect } from 'react';

export default function SpecularButton({
  size = 'md',
  radius = 12,
  tint = '#ffffff',
  tintOpacity = 0.04,
  textColor = '#f5f5f5',
  lineColor = '#ffffff',
  baseColor = '#525252',
  intensity = 1,
  idleIntensity = 0.35,
  shineSize = 10,
  shineFade = 34,
  thickness = 1.2,
  glow = 1,
  followMouse = false,
  proximity = 250,
  href,
  children,
  className = '',
  onClick,
  ...props
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [buttonRect, setButtonRect] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const updateRect = () => {
      const el = document.querySelector('.specular-button');
      if (el) setButtonRect(el.getBoundingClientRect());
    };
    updateRect();
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, []);

  const sizeStyles = {
    sm: { padding: '0.625rem 1.25rem', fontSize: '0.875rem' },
    md: { padding: '0.875rem 1.75rem', fontSize: '1rem' },
    lg: { padding: '1rem 2.5rem', fontSize: '1.125rem' },
  };

  const style = sizeStyles[size] || sizeStyles.md;

  // Calculate specular highlight position based on mouse proximity
  let shineX = 50;
  let shineY = 50;
  let opacity = idleIntensity;

  if (followMouse && buttonRect) {
    const dx = mousePos.x - (buttonRect.left + buttonRect.width / 2);
    const dy = mousePos.y - (buttonRect.top + buttonRect.height / 2);
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < proximity) {
      const ratio = 1 - dist / proximity;
      shineX = 50 + (dx / buttonRect.width) * 50;
      shineY = 50 + (dy / buttonRect.height) * 50;
      opacity = idleIntensity + ratio * intensity;
    }
  }

  const Tag = href ? 'a' : 'button';

  return (
    <Tag
      className={`specular-button relative inline-flex items-center justify-center overflow-hidden rounded-full ${style.padding ? 'px-6 py-3' : ''} ${className}`}
      href={href}
      style={{
        ...style,
        background:
          'linear-gradient(135deg, ' +
          baseColor + ', ' +
          tint + ')' ,
        color: textColor,
        border: `1px solid ${lineColor}`,
        boxShadow: `0 0 ${glow * 20}px ${lineColor}`,
        borderRadius: radius + 'px',
        cursor: 'pointer',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        textDecoration: 'none',
      }}
      onClick={onClick}
      {...props}
    >
      {/* Specular shine overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${shineX}% ${shineY}%, ${tint} 0%, transparent ${shineSize}%)`,
          opacity: opacity,
          transition: 'opacity 0.3s ease',
        }}
      />
      {/* Border glow line */}
      <div
        className="absolute inset-0 pointer-events-none rounded-full"
        style={{
          border: `1px solid ${lineColor}`,
          borderRadius: radius + 'px',
          opacity: glow,
          maskImage:
            'linear-gradient(90deg, transparent, black 25%, black 75%, transparent)',
          maskSize: '200% 100%',
          maskPosition: '0%',
          transition: 'mask-position 2s linear infinite',
        }}
      />
      <span className="relative z-10 font-semibold tracking-wide select-none">
        {children}
      </span>
    </Tag>
  );
}
