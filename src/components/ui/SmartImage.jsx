import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Optimised responsive image component with lazy loading and clean fallback state
 * so layouts never collapse even when offline or before custom uploads arrive.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspect = 'aspect-[4/3]',
  eager = false,
  fallbackLabel = 'Visual Placeholder',
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-surface ${aspect} ${containerClassName}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-line bg-slate-100 p-4 text-center text-muted">
          <ImageIcon className="h-6 w-6" aria-hidden="true" />
          <span className="text-xs font-medium text-body-slate">{fallbackLabel}</span>
        </div>
      )}
    </div>
  );
}
