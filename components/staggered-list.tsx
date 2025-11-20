'use client';

import { ReactNode } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

interface StaggeredListProps {
  children: ReactNode[];
  className?: string;
  animation?: 'fadeInUp' | 'slideInUp' | 'scaleIn';
  staggerDelay?: number;
}

export const StaggeredList = ({
  children,
  className = '',
  animation = 'fadeInUp',
  staggerDelay = 0.1,
}: StaggeredListProps) => {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <div ref={ref} className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          className={
            isVisible
              ? `animate-${animation} delay-${Math.ceil(
                  (staggerDelay * (index + 1)) * 10
                )}`
              : 'opacity-0'
          }
        >
          {child}
        </div>
      ))}
    </div>
  );
};
