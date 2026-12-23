import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#E4EAE7] via-[#ECEFED] to-[#DAE2DE] dark:from-[#171E1B] dark:via-[#1C2420] dark:to-[#131816] text-[#1F4E43] dark:text-[#66B9A3] p-6 text-center ${containerClassName}`}
      >
        <Sparkles className="w-7 h-7 opacity-60 mb-2" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel && <span className="font-display text-lg font-medium tracking-tight opacity-80">{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E7EAE8] dark:bg-[#19201D] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
