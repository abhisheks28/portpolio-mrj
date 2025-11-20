'use client';

import { ReactNode } from 'react';

interface HoverCardProps {
  children: ReactNode;
  className?: string;
  glowEffect?: boolean;
}

export const HoverCard = ({
  children,
  className = '',
  glowEffect = true,
}: HoverCardProps) => {
  return (
    <div
      className={`
        transition-all duration-300 ease-out
        hover:-translate-y-2 hover:shadow-xl
        ${glowEffect ? 'hover-glow' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
