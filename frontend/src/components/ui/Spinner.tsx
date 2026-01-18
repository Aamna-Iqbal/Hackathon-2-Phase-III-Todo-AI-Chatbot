import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | number;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
  let sizeClass = '';

  if (typeof size === 'string') {
    switch(size) {
      case 'sm':
        sizeClass = 'h-4 w-4';
        break;
      case 'md':
        sizeClass = 'h-8 w-8';
        break;
      case 'lg':
        sizeClass = 'h-12 w-12';
        break;
      default:
        sizeClass = 'h-8 w-8';
    }
  } else {
    // If size is a number, convert to appropriate Tailwind classes
    const sizeNum = Math.max(4, size); // Minimum size of 16px (4*4)
    sizeClass = `h-${sizeNum/4} w-${sizeNum/4}`;
  }

  return (
    <div className="flex justify-center items-center">
      <div
        className={`inline-block ${sizeClass} animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] text-primary-500 motion-reduce:animate-[spin_1.5s_linear_infinite]`}
        role="status">
        <span
          className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]"
        >Loading...</span>
      </div>
    </div>
  );
};

export { Spinner };