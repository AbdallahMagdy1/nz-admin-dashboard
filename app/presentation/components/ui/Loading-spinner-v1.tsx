// src/presentation/components/ui/LoadingSpinner.tsx
'use client';
import RocketLoadingSpinner from "./RocketLoadingSpinner";

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  text?: string;
  className?: string;
  overlay?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'medium',
  text = 'Loading...',
  className = '',
  overlay = false
}) => {
  if (overlay) {
    return (
      <div className="fixed inset-0 bg-black h-full w-full bg-opacity-50 flex items-center justify-center z-50">
        <RocketLoadingSpinner size={size} text={text} className={className} />
      </div>
    );
  }

  return <RocketLoadingSpinner size={size} text={text} className={className} />;
};

export default LoadingSpinner;