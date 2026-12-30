import React from 'react';
import { RERA_DETAILS } from '../data/rera';

interface TriivantaMonogramProps {
  className?: string;
  variant?: 'gold' | 'dark' | 'watermark';
}

export const TriivantaMonogram: React.FC<TriivantaMonogramProps> = ({
  className = 'w-8 h-8',
  variant = 'gold',
}) => {
  const variantClass =
    variant === 'dark'
      ? 'brightness-[0.65] contrast-125 saturate-110'
      : variant === 'watermark'
        ? 'opacity-90 saturate-90'
        : 'drop-shadow-[0_1px_4px_rgba(20,11,8,0.45)]';

  return (
    <img
      src={RERA_DETAILS.logoPath}
      alt=""
      aria-hidden="true"
      width={160}
      height={147}
      decoding="async"
      draggable={false}
      className={`${className} object-contain select-none pointer-events-none ${variantClass}`}
      referrerPolicy="no-referrer"
    />
  );
};
