import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface SlideImageProps {
  src: string;
  alt: string;
  title: string;
  accentHex: string;
  className?: string;
}

export function SlideImage({ src, alt, title, accentHex, className = '' }: SlideImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-600 ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, ${accentHex}18, transparent 70%)`,
        }}
      >
        <Microscope className="w-7 h-7" style={{ color: accentHex }} aria-hidden="true" />
        <span className="text-xs font-medium px-3 text-center">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
