import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const Card = ({ children, className = '', hover = false, onClick, style }: CardProps) => {
  return (
    <div
      className={`bg-bg-card rounded-xl border border-border p-6 transition-all duration-200 ${
        hover ? 'hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 cursor-pointer' : ''
      } ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
};
