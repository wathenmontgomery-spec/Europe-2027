import React from 'react';

interface EditorialImageProps {
  slug:
    | 'westminster-twilight'
    | 'yorkshire-station'
    | 'st-pancras-dusk'
    | 'british-feast';
  alt: string;
  eyebrow?: string;
  caption?: string;
  eager?: boolean;
  aspectClass?: string;
  children?: React.ReactNode;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  slug,
  alt,
  eyebrow,
  caption,
  eager = false,
  aspectClass = 'aspect-[16/9]',
  children,
}) => {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-ink shadow-card">
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <picture>
          <source srcSet={`./images/${slug}.webp`} type="image/webp" />
          <img
            src={`./images/${slug}.jpg`}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            fetchPriority={eager ? 'high' : 'auto'}
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10" />
        {(eyebrow || caption || children) && (
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
            {eyebrow && (
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-200">
                {eyebrow}
              </p>
            )}
            {caption && (
              <figcaption className="font-display text-xl font-bold leading-snug sm:text-2xl">
                {caption}
              </figcaption>
            )}
            {children}
          </div>
        )}
      </div>
    </figure>
  );
};
