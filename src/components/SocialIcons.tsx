import React from 'react';

const makeSvgDataUri = (svg: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const SOCIAL_PLATFORM_ICONS: Record<string, string> = {
  YouTube: makeSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect x="4" y="12" width="56" height="40" rx="12" fill="#FF0000"/>
      <polygon points="26,22 26,42 44,32" fill="#FFFFFF"/>
    </svg>`
  ),
  Instagram: makeSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FEDA75"/>
          <stop offset="30%" stop-color="#FA7E1E"/>
          <stop offset="65%" stop-color="#D62976"/>
          <stop offset="100%" stop-color="#4F5BD5"/>
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="15" fill="url(#igGrad)"/>
      <rect x="16" y="16" width="32" height="32" rx="9" fill="none" stroke="#FFFFFF" stroke-width="3.8"/>
      <circle cx="32" cy="32" r="7.5" fill="none" stroke="#FFFFFF" stroke-width="3.8"/>
      <circle cx="42" cy="22" r="2.6" fill="#FFFFFF"/>
    </svg>`
  ),
  Facebook: makeSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="#1877F2"/>
      <path d="M36 56V36h6.5l1-7.5H36v-4.8c0-2.2.6-3.7 3.8-3.7h4V13.2c-.7-.1-3-.3-5.8-.3-5.7 0-9.6 3.5-9.6 9.9v5.7H22v7.5h6.4V56H36z" fill="#FFFFFF"/>
    </svg>`
  ),
  Telegram: makeSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="#229ED9"/>
      <path d="M46.5 19.5L14.8 31.7c-2.2.9-2.2 2.1-.4 2.6l8.1 2.5 18.8-11.8c.9-.5 1.7-.2 1 .4L27.1 39.2l-.6 8.3c.8 0 1.2-.4 1.6-.8l3.9-3.8 8.1 6c1.5.8 2.6.4 3-1.4l5.4-25.4c.5-2.1-.8-3.1-2-2.6z" fill="#FFFFFF"/>
    </svg>`
  ),
  Threads: makeSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect x="6" y="6" width="52" height="52" rx="15" fill="#18181B" stroke="#3F3F46" stroke-width="2"/>
      <path d="M33.2 19c-7.6 0-12.8 5.2-12.8 13.1 0 8.2 5.4 13.4 13.3 13.4 4.8 0 8.7-1.6 11-4.3l-3.1-2.8c-1.7 1.9-4.5 3.1-7.8 3.1-5.5 0-9-3.5-9.1-9.3 0-5.4 3.4-9.1 8.6-9.1 4.8 0 7.7 2.8 7.9 7.3.1 2.9-.9 4.7-2.6 4.7-1.4 0-2.1-1-2.1-2.7v-7h-4.1v2.1c-1.1-1.5-2.7-2.4-4.7-2.4-3.7 0-6.4 2.9-6.4 6.9s2.7 6.8 6.3 6.8c2.2 0 4-1 5-2.6.8 1.7 2.3 2.7 4.4 2.7 4.1 0 6.8-3.3 6.7-8.7-.2-6.6-4.7-11.2-12.6-11.2zm-1.1 15.8c-1.8 0-3-1.3-3-3.2s1.2-3.2 3-3.2c1.9 0 3.1 1.3 3.1 3.2 0 1.9-1.2 3.2-3.1 3.2z" fill="#F8FAFC"/>
    </svg>`
  ),
  X: makeSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect x="6" y="6" width="52" height="52" rx="15" fill="#111111" stroke="#3F3F46" stroke-width="2"/>
      <path d="M20 19h5.6l8 10.6L42.8 19H46l-10.9 12.6L46.5 46h-5.6l-8.6-11.4L22.3 46H19l11.6-13.4L20 19zm4.8 2.6l16 21.8h2.4l-16-21.8h-2.4z" fill="#FFFFFF"/>
    </svg>`
  ),
};

interface SocialChannelImageProps {
  name: string;
  className?: string;
}

export const SocialChannelImage: React.FC<SocialChannelImageProps> = ({
  name,
  className = 'w-10 h-10',
}) => {
  const src = SOCIAL_PLATFORM_ICONS[name] || SOCIAL_PLATFORM_ICONS.YouTube;
  return (
    <img
      src={src}
      alt={`AtmaSaadhaan official ${name} channel icon`}
      className={`${className} object-contain select-none`}
    />
  );
};
