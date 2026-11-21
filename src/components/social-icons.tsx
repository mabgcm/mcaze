type SocialIconName = "facebook" | "instagram" | "youtube" | "tiktok" | "x" | "whatsapp";

type SocialIconProps = {
  icon: SocialIconName;
  className?: string;
};

export function SocialIcon({ icon, className = "h-5 w-5" }: SocialIconProps) {
  if (icon === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
        <path d="M14 8.4V6.7c0-.8.2-1.3 1.4-1.3H17V2.2C16.2 2.1 15.3 2 14.3 2c-2.8 0-4.7 1.7-4.7 4.8v1.6H6.5V12h3.1v10H14V12h3l.5-3.6H14Z" />
      </svg>
    );
  }

  if (icon === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-none stroke-current stroke-[1.9]`}>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.8" cy="7.2" r="0.9" className="fill-current stroke-none" />
      </svg>
    );
  }

  if (icon === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
        <path d="M21.5 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.4.5a3 3 0 0 0-2.1 2.1A31.1 31.1 0 0 0 2 12a31.1 31.1 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.4.5 7.4.5s5.6 0 7.4-.5a3 3 0 0 0 2.1-2.1A31.1 31.1 0 0 0 22 12a31.1 31.1 0 0 0-.5-4.8ZM10 15.4V8.6l5.8 3.4L10 15.4Z" />
      </svg>
    );
  }

  if (icon === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
        <path d="M15.6 2c.4 2.7 1.9 4.3 4.4 4.5v3.6a8 8 0 0 1-4.3-1.3v6.4c0 4.1-2.5 6.8-6.3 6.8A5.4 5.4 0 0 1 4 16.5c0-3.3 2.6-5.7 6.1-5.5v3.7c-1.5-.2-2.5.5-2.5 1.8 0 1.2.8 2 1.9 2 1.3 0 2.1-.8 2.1-2.7V2h4Z" />
      </svg>
    );
  }

  if (icon === "whatsapp") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className={`${className} fill-current`}>
        <path d="M16 3.5A12.4 12.4 0 0 0 5.3 22.2L4 28.5l6.4-1.5A12.4 12.4 0 1 0 16 3.5Zm0 22.5a10 10 0 0 1-5.1-1.4l-.4-.2-3.2.8.7-3.1-.2-.4A10 10 0 1 1 16 26Zm5.7-7.5c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-2.4-1.5 9.1 9.1 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5a.6.6 0 0 0 0-.5c-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.1 3a11.4 11.4 0 0 0 4.4 4.3c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.8-.7 2-1.4s.2-1.3.2-1.4-.2-.2-.5-.4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current`}>
      <path d="M14.2 10.2 22.6 0h-2l-7.3 8.8L7.5 0H.8l8.8 13.1L.8 24h2l7.7-9.4 6.2 9.4h6.7l-9.2-13.8Zm-2.7 3.3-.9-1.3L3.5 1.6h3l5.7 8.5.9 1.3 7.5 11.1h-3l-6.1-9Z" />
    </svg>
  );
}
