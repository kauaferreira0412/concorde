const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function MicIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

export function MicOffIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="2" y1="2" x2="22" y2="22" />
      <path d="M9 9v3a3 3 0 0 0 4.6 2.55" />
      <path d="M15 6.5V5a3 3 0 0 0-5.94-.6" />
      <path d="M5 10a7 7 0 0 0 10.6 6" />
      <path d="M18.9 13A7 7 0 0 0 19 10" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

export function HeadphonesIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M3 13a9 9 0 0 1 18 0" />
      <rect x="3" y="13" width="4" height="7" rx="1.5" />
      <rect x="17" y="13" width="4" height="7" rx="1.5" />
    </svg>
  );
}

export function HeadphonesOffIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="2" y1="2" x2="22" y2="22" />
      <path d="M3 13a9 9 0 0 1 15.5-6.3" />
      <path d="M21 13a9 9 0 0 0-1.2-4.5" />
      <rect x="3" y="13" width="4" height="7" rx="1.5" />
      <path d="M17 13.6V20a1.5 1.5 0 0 0 1.5 1.5h1a1.5 1.5 0 0 0 1.5-1.5v-2.6" />
    </svg>
  );
}

export function ScreenShareIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <polyline points="8 12 12 8 16 12" />
      <line x1="12" y1="8" x2="12" y2="14" />
    </svg>
  );
}

export function PhoneOffIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="2" y1="2" x2="22" y2="22" />
      <path d="M10.5 6.5a2 2 0 0 1 2-1.7l1.3.2a2 2 0 0 1 1.6 1.6l.4 2a2 2 0 0 1-.6 1.9l-1 1" />
      <path d="M7.4 9.6a2 2 0 0 0-.4 2.2c.9 2.1 2.3 4.1 4.2 5.7.5.4 1.3.4 1.8-.1l1.4-1.4" />
      <path d="M4.3 4.3 19.7 19.7" />
    </svg>
  );
}

export function HangUpIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      width={props.size || 18}
      height={props.size || 18}
      className={props.className}
    >
      <path d="M12 8.5c-4.2 0-8 1.64-11.4 4.55a1.15 1.15 0 0 0-.04 1.7l2.53 2.53c.42.42 1.08.46 1.55.1a13.3 13.3 0 0 1 2.83-1.7c.44-.2.71-.65.68-1.13l-.2-2.63A15.6 15.6 0 0 1 12 10.9c1.37 0 2.7.16 3.95.62l-.2 2.63c-.03.48.24.93.68 1.13a13.3 13.3 0 0 1 2.83 1.7c.47.36 1.13.32 1.55-.1l2.53-2.53a1.15 1.15 0 0 0-.04-1.7C20 10.14 16.2 8.5 12 8.5z" />
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3z" />
    </svg>
  );
}

export function SettingsIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}

export function LogOutIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export function MaximizeIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v3" />
      <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
      <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
    </svg>
  );
}

export function MinimizeIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M8 3v3a2 2 0 0 1-2 2H3" />
      <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
      <path d="M3 16h3a2 2 0 0 1 2 2v3" />
      <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
    </svg>
  );
}

export function WidenIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="7 8 3 12 7 16" />
      <polyline points="17 8 21 12 17 16" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}

export function PlusIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function ImageIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

export function CameraIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

export function ZoomInIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

export function ZoomOutIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

export function CopyIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CameraOffIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="1" y1="1" x2="23" y2="23" />
      <path d="M21 19a2 2 0 0 1-2 2H5.5" />
      <path d="M3.5 15.5A2 2 0 0 1 3 15V8a2 2 0 0 1 2-2h4l2-3h4.2" />
      <path d="M17.5 6H19a2 2 0 0 1 2 2v9.5" />
      <path d="M14.5 13.4a4 4 0 0 1-5.9 2.1" />
      <path d="M9.2 9.2A4 4 0 0 1 16 12" />
    </svg>
  );
}

export function PencilIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    </svg>
  );
}

export function TrashIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function XIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function ChevronsLeftIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="11 17 6 12 11 7" />
      <polyline points="18 17 13 12 18 7" />
    </svg>
  );
}

export function VolumeIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polygon points="4 9 8 9 12 5 12 19 8 15 4 15 4 9" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 6a8.5 8.5 0 0 1 0 12" />
    </svg>
  );
}

export function EyeIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeOffIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M9.9 5.2A10.9 10.9 0 0 1 12 5c7 0 10.5 7 10.5 7a13.2 13.2 0 0 1-3 3.9" />
      <path d="M6.3 6.7C3.4 8.6 1.5 12 1.5 12s3.5 7 10.5 7a10.4 10.4 0 0 0 4.4-.9" />
      <path d="M9.5 10a3 3 0 0 0 4.2 4.2" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

export function HashIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="5" y1="9" x2="19" y2="9" />
      <line x1="5" y1="15" x2="19" y2="15" />
      <line x1="10" y1="4" x2="8" y2="20" />
      <line x1="16" y1="4" x2="14" y2="20" />
    </svg>
  );
}

export function ReplyIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="9 17 4 12 9 7" />
      <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
    </svg>
  );
}

export function UserIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function KeyboardIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="6" y1="9" x2="6" y2="9" />
      <line x1="10" y1="9" x2="10" y2="9" />
      <line x1="14" y1="9" x2="14" y2="9" />
      <line x1="18" y1="9" x2="18" y2="9" />
      <line x1="6" y1="13" x2="6" y2="13" />
      <line x1="18" y1="13" x2="18" y2="13" />
      <line x1="8" y1="16" x2="16" y2="16" />
    </svg>
  );
}

export function BellIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M6 8a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6" />
      <path d="M10.5 20a1.5 1.5 0 0 0 3 0" />
    </svg>
  );
}

export function LockIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function ChevronDownIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function UsersIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function ChevronsRightIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="13 17 18 12 13 7" />
      <polyline points="6 17 11 12 6 7" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

export function ExternalLinkIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function DownloadIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M12 3v12" />
      <polyline points="7 11 12 16 17 11" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function AlertTriangleIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function MegaphoneIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M3 11v2a2 2 0 0 0 2 2h1l3 6h2l-1-6h1l9 4V5l-9 4H6a2 2 0 0 0-2 2Z" />
      <path d="M11 9v6" />
    </svg>
  );
}

export function MusicNoteIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

export function SkipForwardIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polygon points="5 4 15 12 5 20 5 4" />
      <line x1="19" y1="5" x2="19" y2="19" />
    </svg>
  );
}

export function RepeatIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="12" y1="17" x2="12" y2="22" />
      <path d="M5 17h14l-1.5-2.5a3 3 0 0 1-.5-1.7V9a5 5 0 0 0-10 0v3.8a3 3 0 0 1-.5 1.7L5 17z" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function SmileIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

export function FolderIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    </svg>
  );
}

export function ListIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="9" y1="6" x2="20" y2="6" />
      <line x1="9" y1="12" x2="20" y2="12" />
      <line x1="9" y1="18" x2="20" y2="18" />
      <line x1="4" y1="6" x2="4.01" y2="6" />
      <line x1="4" y1="12" x2="4.01" y2="12" />
      <line x1="4" y1="18" x2="4.01" y2="18" />
    </svg>
  );
}

export function BarChartIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <line x1="4" y1="20" x2="4" y2="12" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="20" y1="20" x2="20" y2="16" />
    </svg>
  );
}

export function MessageSquareIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function FileIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

export function BlockIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <circle cx="12" cy="12" r="9" />
      <line x1="5.5" y1="18.5" x2="18.5" y2="5.5" />
    </svg>
  );
}

export function MapIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

export function MapPinIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function SendIcon(props) {
  return (
    <svg {...base} width={props.size || 16} height={props.size || 16} className={props.className}>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22 11 13 2 9z" />
    </svg>
  );
}

export function PaletteIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z" />
      <circle cx="7.5" cy="11.5" r="1.2" />
      <circle cx="10.5" cy="7.5" r="1.2" />
      <circle cx="15.5" cy="8.5" r="1.2" />
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function ChevronLeftIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function PictureInPictureIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <rect x="12" y="11" width="7" height="6" rx="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ClapperIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9Z" />
      <path d="M3 10 4.5 4h3L6 9" />
      <path d="M9.5 9 11 4h3l-1.5 5" />
      <path d="M16 9l1.5-5h2l-1.5 5" />
    </svg>
  );
}

export function GamepadIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <path d="M6 11h4" />
      <path d="M8 9v4" />
      <line x1="15" y1="12" x2="15.01" y2="12" />
      <line x1="18" y1="10" x2="18.01" y2="10" />
      <path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59l-.9 7.94A2.5 2.5 0 0 0 4.28 19.4c1 0 1.92-.6 2.3-1.53L7.6 15h8.8l1.02 2.87a2.5 2.5 0 0 0 2.3 1.53 2.5 2.5 0 0 0 2.48-2.87l-.9-7.94A4 4 0 0 0 17.32 5z" />
    </svg>
  );
}

export function TerminalIcon(props) {
  return (
    <svg {...base} width={props.size || 18} height={props.size || 18} className={props.className}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}
