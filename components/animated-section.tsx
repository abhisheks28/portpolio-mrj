'use client';

import { ReactNode } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fadeInUp' | 'fadeInDown' | 'slideInUp' | 'rotateIn' | 'scaleIn';
  delay?: string;
}

export const AnimatedSection = ({
  children,
  className = '',
  animation = 'fadeInUp',
  delay = '',
}: AnimatedSectionProps) => {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`${
        isVisible ? `animate-${animation} ${delay}` : 'opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
};
