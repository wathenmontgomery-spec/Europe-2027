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
  emerald: 'text-pine border-pine/30 bg-pine-tint/70',
  crimson: 'text-bordeaux border-bordeaux/30 bg-bordeaux-tint',
  brass: 'text-charcoal border-stone-hairline bg-stone-soft/80',
  ink: 'text-graphite border-stone-hairline bg-transparent',
};

export const PassportStamp: React.FC<PassportStampProps> = ({
  label,
  sublabel,
  tone = 'ink',
  size = 'sm',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border font-sans font-medium uppercase tracking-[0.18em] leading-none select-none ${
        TONE_CLASSES[tone]
      } ${size === 'sm' ? 'px-2.5 py-1.5 text-[10px]' : 'px-3 py-1.5 text-[11px]'} ${className}`}
    >
      <span>{label}</span>
      {sublabel && (
        <span className="border-l border-current/25 pl-1.5 font-normal opacity-80">
          {sublabel}
        </span>
      )}
    </span>
  );
};
