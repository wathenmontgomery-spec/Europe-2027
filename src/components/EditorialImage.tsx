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
    <figure className="relative overflow-hidden rounded-sm bg-charcoal">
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        {(eyebrow || caption || children) && (
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
            {eyebrow && (
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-white/80 sm:text-[11px]">
                {eyebrow}
              </p>
            )}
            {caption && (
              <figcaption className="font-display text-2xl font-light leading-tight tracking-tight text-white sm:text-4xl">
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
