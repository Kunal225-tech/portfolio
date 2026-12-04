import type { SVGProps } from "react";

interface TechIconProps extends SVGProps<SVGSVGElement> {
  name: string;
}

export function TechIcon({ name, className = "h-4 w-4", ...props }: TechIconProps) {
  switch (name) {
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="#3178C6" strokeWidth="1.75" />
          <path d="M7.5 10.5H13M10.25 10.5V17.5" stroke="#3178C6" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17.5 11.7c-.4-.7-1.1-1-1.9-1-1 0-1.7.6-1.7 1.4 0 .9.6 1.3 1.8 1.7 1.2.4 2 .9 2 2 0 1.2-.9 2-2.3 2-1.1 0-1.9-.4-2.4-1.2" stroke="#3178C6" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="#F7DF1E" strokeWidth="1.75" />
          <path d="M11 10.5V15.5C11 16.7 10.2 17.5 9.1 17.5C8.3 17.5 7.8 17.1 7.5 16.5" stroke="#F7DF1E" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17.5 11.7c-.4-.7-1.1-1-1.9-1-1 0-1.7.6-1.7 1.4 0 .9.6 1.3 1.8 1.7 1.2.4 2 .9 2 2 0 1.2-.9 2-2.3 2-1.1 0-1.9-.4-2.4-1.2" stroke="#F7DF1E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "C++":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="#659AD2" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M10.8 9.7A3.2 3.2 0 1 0 10.8 14.3" stroke="#659AD2" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M13.5 12H16.5M15 10.5V13.5M17.5 12H19.5M18.5 11V13" stroke="#659AD2" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "C":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="#A8B9CC" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M14.8 9.3A3.8 3.8 0 1 0 14.8 14.7" stroke="#A8B9CC" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "Python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 3C9.2 3 9 4.5 9 6V8H14V9.5H7.2C5 9.5 3.5 11 3.5 13.5C3.5 16 4.8 17 6.8 17H8.5V14.8C8.5 13 9.8 11.8 11.6 11.8H14.5C15.9 11.8 17 10.7 17 9.2V6C17 4.2 15.2 3 12 3Z" stroke="#3776AB" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 21C14.8 21 15 19.5 15 18V16H10V14.5H16.8C19 14.5 20.5 13 20.5 10.5C20.5 8 19.2 7 17.2 7H15.5V9.2C15.5 11 14.2 12.2 12.4 12.2H9.5C8.1 12.2 7 13.3 7 14.8V18C7 19.8 8.8 21 12 21Z" stroke="#FFD43B" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="10.7" cy="5.6" r="0.8" fill="#3776AB" />
          <circle cx="13.3" cy="18.4" r="0.8" fill="#FFD43B" />
        </svg>
      );

    case "Java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M6 12H16V15.2C16 17.6 14 19.5 11 19.5C8 19.5 6 17.6 6 15.2V12Z" stroke="#F89820" strokeWidth="1.7" />
          <path d="M16 13H17.6C18.7 13 19.5 13.8 19.5 14.9C19.5 16 18.7 16.8 17.6 16.8H15.8" stroke="#F89820" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M9.5 9C9 7.8 10.5 6.8 10 5.2M13 9C12.5 7.8 14 6.8 13.5 5.2" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5 21.2H17.5" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 16V8.5L17.2 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "React.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M6.8 9.8C7.6 6.8 9.6 5.5 12.2 5.5C15.5 5.5 16.3 7.9 18 8.3C19.2 8.6 20.2 8.1 21 7.2C20.2 10.2 18.2 11.5 15.6 11.5C12.3 11.5 11.5 9.1 9.8 8.7C8.6 8.4 7.6 8.9 6.8 9.8Z" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M3 16.3C3.8 13.3 5.8 12 8.4 12C11.7 12 12.5 14.4 14.2 14.8C15.4 15.1 16.4 14.6 17.2 13.7C16.4 16.7 14.4 18 11.8 18C8.5 18 7.7 15.6 6 15.2C4.8 14.9 3.8 15.4 3 16.3Z" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case "HTML / CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M4 4H20L18.5 18.2L12 20.5L5.5 18.2L4 4Z" stroke="#E34F26" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 9.2L6.8 11.8L8.5 14.4M15.5 9.2L17.2 11.8L15.5 14.4M13 8.5L11 15.2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="#5FA04E" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9.5 15V9L14.5 15V9" stroke="#5FA04E" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 12H11C11 10.3 9.9 9.2 8.7 9.2C7.4 9.2 6.5 10.4 6.5 12C6.5 13.6 7.5 14.8 9 14.8C9.8 14.8 10.4 14.5 10.8 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13.5 9.4L17.5 14.6M17.5 9.4L13.5 14.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 3C12 3 17.5 8 17.5 13.5C17.5 17.2 14.9 19.6 12 20.5C9.1 19.6 6.5 17.2 6.5 13.5C6.5 8 12 3 12 3Z" stroke="#47A248" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 7.5V21" stroke="#47A248" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "Mongoose":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="6.5" cy="7" r="2.5" stroke="#880000" strokeWidth="1.7" />
          <circle cx="17.5" cy="7" r="2.5" stroke="#880000" strokeWidth="1.7" />
          <circle cx="12" cy="17.5" r="2.5" stroke="#47A248" strokeWidth="1.7" />
          <path d="M8.2 9L10.8 15.2M15.8 9L13.2 15.2M9 7H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" stroke="#00758F" strokeWidth="1.7" />
          <path d="M4.5 6.5V17.5C4.5 19 7.9 20.3 12 20.3C16.1 20.3 19.5 19 19.5 17.5V6.5" stroke="#00758F" strokeWidth="1.7" />
          <path d="M4.5 12C4.5 13.5 7.9 14.8 12 14.8C16.1 14.8 19.5 13.5 19.5 12" stroke="#F29111" strokeWidth="1.6" />
        </svg>
      );

    case "REST APIs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M8 7L4 12L8 17M16 7L20 12L16 17" stroke="#3B82F6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 6.5L10.5 17.5" stroke="#10B981" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case "Docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M3 13.5H19.5C20.2 12 21 11.8 21.5 11.8C21.2 15 18.8 19 12.2 19C6.8 19 3.5 16.8 3 13.5Z" stroke="#2496ED" strokeWidth="1.7" strokeLinejoin="round" />
          <rect x="6" y="10" width="2.5" height="2.2" stroke="#2496ED" strokeWidth="1.4" />
          <rect x="9.5" y="10" width="2.5" height="2.2" stroke="#2496ED" strokeWidth="1.4" />
          <rect x="13" y="10" width="2.5" height="2.2" stroke="#2496ED" strokeWidth="1.4" />
          <rect x="9.5" y="6.8" width="2.5" height="2.2" stroke="#2496ED" strokeWidth="1.4" />
          <rect x="13" y="6.8" width="2.5" height="2.2" stroke="#2496ED" strokeWidth="1.4" />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 2.8L21.2 12L12 21.2L2.8 12L12 2.8Z" stroke="#F05032" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="12" cy="9" r="1.4" stroke="#F05032" strokeWidth="1.5" />
          <circle cx="12" cy="15.5" r="1.4" stroke="#F05032" strokeWidth="1.5" />
          <circle cx="15.5" cy="12" r="1.4" stroke="#F05032" strokeWidth="1.5" />
          <path d="M12 10.4V14.1M13 9.9L14.5 11.1" stroke="#F05032" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M15 21v-3.5a4.5 4.5 0 0 0-.9-3.2c2.9 0 5.9-1.8 5.9-5.3.1-1.2-.3-2.4-1-3.4.3-1.1.3-2.2 0-3.3 0 0-1 0-3 1.4a10.4 10.4 0 0 0-7.9 0C6.1 2.3 5 2.3 5 2.3c-.3 1.1-.3 2.2 0 3.3A5.2 5.2 0 0 0 4 9c0 3.5 3 5.3 5.9 5.3-.4.5-.7 1-.9 1.6-.2.6-.2 1.2-.1 1.7V21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9 17.5c-4.2 1.8-4.7-1.9-6.5-1.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "Postman":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="9" stroke="#FF6C37" strokeWidth="1.7" />
          <path d="M8.5 15.5L15.5 8.5M15.5 8.5H11M15.5 8.5V13" stroke="#FF6C37" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "MongoDB Compass":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="9" stroke="#13AA52" strokeWidth="1.7" />
          <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" stroke="#13AA52" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="1" fill="#13AA52" />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 4.5L20.5 19.2H3.5L12 4.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}
