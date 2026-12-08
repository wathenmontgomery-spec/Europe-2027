import React from 'react';

interface PassportStampProps {
  label: string;
  sublabel?: string;
  tone?: 'emerald' | 'crimson' | 'brass' | 'ink';
  rotate?: 'left' | 'right' | 'none';
  size?: 'sm' | 'md';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<PassportStampProps['tone']>, string> = {
  emerald: 'text-emerald-york border-emerald-york bg-emerald-light/65',
  crimson: 'text-crimson-rail border-crimson-rail bg-crimson-light/70',
  brass: 'text-brass-luggage border-brass-luggage bg-brass-light/75',
  ink: 'text-ink border-ink/70 bg-slate-100/80',
};

const ROTATE_CLASSES: Record<NonNullable<PassportStampProps['rotate']>, string> = {
  left: '-rotate-3',
  right: 'rotate-3',
  none: 'rotate-0',
};

export const PassportStamp: React.FC<PassportStampProps> = ({
  label,
  sublabel,
  tone = 'emerald',
  rotate = 'left',
  size = 'sm',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex flex-col items-center justify-center rounded-md border-2 border-dashed font-extrabold uppercase tracking-[0.14em] leading-none select-none ${
        TONE_CLASSES[tone]
      } ${ROTATE_CLASSES[rotate]} ${
        size === 'sm' ? 'px-2.5 py-1 text-[10px]' : 'px-3.5 py-1.5 text-xs'
      } ${className}`}
      style={{
        boxShadow: 'inset 0 0 0 1px currentColor',
      }}
    >
      <span>{label}</span>
      {sublabel && (
        <span className="mt-0.5 text-[9px] font-semibold tracking-[0.1em] opacity-85">
          {sublabel}
        </span>
      )}
    </span>
  );
};
