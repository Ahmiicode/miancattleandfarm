import React from 'react';

interface SectionHeadingProps {
  title: string;
  align?: 'center' | 'left';
  variant?: 'default' | 'dark-on-yellow' | 'gold-on-dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  align = 'center',
  variant = 'default',
  className = '',
}) => {
  const titleColor =
    variant === 'gold-on-dark' ? '#fec321' : '#231f20';
  const ornamentColor =
    variant === 'gold-on-dark'
      ? '#ffffff'
      : variant === 'dark-on-yellow'
      ? '#231f20'
      : '#fec321';

  return (
    <div
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      <h2
        className="font-serif-display font-bold leading-[1.2] tracking-[-0.01em]"
        style={{
          color: titleColor,
          fontSize: 'clamp(2rem, 3.6vw, 3.2rem)',
        }}
      >
        {title}
      </h2>
      <div
        className={`section-title-ornament ${align === 'left' ? 'align-left' : ''}`}
      >
        <span
          className="ornament-line"
          style={{ backgroundColor: ornamentColor }}
        />
        {/* Vintage dairy cow & pasture emblem matching Fontello \e8f7 */}
        <svg
          width="30"
          height="22"
          viewBox="0 0 36 26"
          fill="none"
          aria-hidden="true"
          style={{ color: ornamentColor }}
          className="shrink-0"
        >
          <path
            d="M7.5 6.5C5.2 6.5 3.5 5 2.5 3C4.5 2.7 6.8 3.6 8.3 5.1C9.7 3.8 11.7 3 14 3H22C24.3 3 26.3 3.8 27.7 5.1C29.2 3.6 31.5 2.7 33.5 3C32.5 5 30.8 6.5 28.5 6.5C29.4 8.2 29.8 10.1 29.5 12.1L28.2 19.3C27.8 21.8 25.7 23.6 23.1 23.6H12.9C10.3 23.6 8.2 21.8 7.8 19.3L6.5 12.1C6.2 10.1 6.6 8.2 7.5 6.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="13.5" cy="11.5" r="1.4" fill="currentColor" />
          <circle cx="22.5" cy="11.5" r="1.4" fill="currentColor" />
          <path
            d="M12.5 17.2C14.2 18.8 21.8 18.8 23.5 17.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="15" cy="16" r="0.9" fill="currentColor" />
          <circle cx="21" cy="16" r="0.9" fill="currentColor" />
        </svg>
        <span
          className="ornament-line"
          style={{ backgroundColor: ornamentColor }}
        />
      </div>
    </div>
  );
};
