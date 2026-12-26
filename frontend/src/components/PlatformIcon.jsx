import { Globe } from 'lucide-react';

export function PlatformIcon({ slug, size = 18, color }) {
  switch (slug) {
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke={color || '#E1306C'} strokeWidth="2" />
          <circle cx="12" cy="12" r="4" stroke={color || '#E1306C'} strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.3" fill={color || '#E1306C'} />
        </svg>
      );
    case 'youtube':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="4" stroke={color || '#FF3B30'} strokeWidth="2" />
          <path d="M10.2 9.2L15.6 12L10.2 14.8V9.2Z" fill={color || '#FF3B30'} />
        </svg>
      );
    case 'x':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 4L10.8 12.6L4.5 20H6.7L11.8 14L16.3 20H20L13.4 11L19.2 4H17L12.4 9.5L8.2 4H4.5Z"
            fill={color || '#E5E7EB'}
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke={color || '#0A66C2'} strokeWidth="2" />
          <circle cx="8" cy="8.2" r="1.2" fill={color || '#0A66C2'} />
          <path d="M8 11V16.8M12.2 16.8V11M12.2 13.2C12.2 11.7 13.3 10.8 14.7 10.8C16.1 10.8 16.9 11.8 16.9 13.4V16.8" stroke={color || '#0A66C2'} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M14.5 4V14.4C14.5 16.4 12.9 18 10.9 18C8.9 18 7.3 16.4 7.3 14.4C7.3 12.4 8.9 10.8 10.9 10.8"
            stroke={color || '#25F4EE'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path d="M14.5 4C15.1 6.7 16.9 8.4 19.3 8.7" stroke={color || '#25F4EE'} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'discord':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7.2 6.8C9 5.8 11 5.5 12 5.5C13 5.5 15 5.8 16.8 6.8L19.2 15.2C17.8 16.7 16 17.6 14.4 17.9L13.5 16.4M9.6 17.9C8 17.6 6.2 16.7 4.8 15.2L7.2 6.8"
            stroke={color || '#5865F2'}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.6" cy="12.2" r="1.2" fill={color || '#5865F2'} />
          <circle cx="14.4" cy="12.2" r="1.2" fill={color || '#5865F2'} />
        </svg>
      );
    case 'reddit':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="13.8" rx="7" ry="5" stroke={color || '#FF4500'} strokeWidth="2" />
          <path d="M12 8.8L13.6 5.2L17.2 6" stroke={color || '#FF4500'} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17.8" cy="6" r="1.4" fill={color || '#FF4500'} />
          <circle cx="9.6" cy="13.2" r="1.1" fill={color || '#FF4500'} />
          <circle cx="14.4" cy="13.2" r="1.1" fill={color || '#FF4500'} />
          <path d="M9.6 16C10.8 16.8 13.2 16.8 14.4 16" stroke={color || '#FF4500'} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'threads':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15.8 11.4C15.6 8.8 14 7.4 11.9 7.4C9.8 7.4 8.3 8.8 8.3 10.6C8.3 13 10.4 13.8 12.6 13.4C14.7 13 16.1 14 16 15.8C15.8 18 13.8 19.2 11.2 19.2C7.4 19.2 5 16.4 5 12C5 7.4 7.9 4.5 12.1 4.5C15.8 4.5 18.6 6.8 19.1 10.5"
            stroke={color || '#F3F5F8'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return <Globe size={size} color={color || '#14D9A2'} />;
  }
}
