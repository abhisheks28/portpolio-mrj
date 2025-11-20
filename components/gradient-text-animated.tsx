'use client';

interface GradientTextAnimatedProps {
  text: string;
  className?: string;
  animate?: boolean;
}

export const GradientTextAnimated = ({
  text,
  className = '',
  animate = true,
}: GradientTextAnimatedProps) => {
  return (
    <span
      className={`
        bg-gradient-to-r from-primary via-accent to-primary bg-[size:200%_auto]
        bg-clip-text text-transparent
        ${animate ? 'animate-gradient' : ''}
        ${className}
      `}
      style={animate ? {
        animation: 'gradientShift 3s ease-in-out infinite',
      } : {}}
    >
      {text}
    </span>
  );
};
