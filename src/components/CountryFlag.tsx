import type { CountryCode } from "@/data/clubs";
import { cn } from "@/lib/utils";

interface CountryFlagProps {
  code: CountryCode;
  label?: string;
  className?: string;
}

/**
 * Crisp inline SVG flags for all 31 countries across clubs & footballers (zero emojis).
 */
export function CountryFlag({ code, label, className }: CountryFlagProps) {
  const common = cn(
    "inline-block shrink-0 rounded-[4px] ring-1 ring-black/10 dark:ring-white/15 overflow-hidden",
    className ?? "h-4 w-6",
  );

  const ariaProps = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  switch (code) {
    case "TR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="11.5" cy="10" r="5" fill="#FFFFFF" />
          <circle cx="12.8" cy="10" r="4" fill="#E30A17" />
          <polygon points="18.2,10 16.4,10.6 16.9,12.4 15.6,11.1 14,11.9 14.9,10.2 14,8.6 15.6,9.4 16.9,8.1 16.4,9.9" fill="#FFFFFF" />
        </svg>
      );
    case "AZ":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#00B5E2" />
          <rect y="6.67" width="30" height="6.67" fill="#EF3340" />
          <rect y="13.34" width="30" height="6.66" fill="#509E2F" />
          <circle cx="14" cy="10" r="2.6" fill="#FFFFFF" />
          <circle cx="14.9" cy="10" r="2.1" fill="#EF3340" />
          <circle cx="17.3" cy="10" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect x="12.5" width="5" height="20" fill="#CF142B" />
          <rect y="7.5" width="30" height="5" fill="#CF142B" />
        </svg>
      );
    case "SCO":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#005EB8" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="3.6" />
        </svg>
      );
    case "ES":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#AA151B" />
          <rect y="5" width="30" height="10" fill="#F1BF00" />
          <rect x="6.5" y="7.5" width="3" height="5" rx="0.8" fill="#AA151B" />
        </svg>
      );
    case "IT":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#CE2B37" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#111111" />
          <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
          <rect y="13.34" width="30" height="6.66" fill="#FFCE00" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#002395" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#ED2939" />
        </svg>
      );
    case "NL":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#AE1C28" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#21468B" />
        </svg>
      );
    case "PT":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="12" height="20" fill="#006600" />
          <rect x="12" width="18" height="20" fill="#FF0000" />
          <circle cx="12" cy="10" r="3.8" fill="#FFCC00" />
          <rect x="10.6" y="8.2" width="2.8" height="3.6" rx="0.6" fill="#FFFFFF" />
        </svg>
      );
    case "BE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#111111" />
          <rect x="10" width="10" height="20" fill="#FAE042" />
          <rect x="20" width="10" height="20" fill="#ED2939" />
        </svg>
      );
    case "GR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#0D5EAF" />
          <rect y="2.22" width="30" height="2.22" fill="#FFFFFF" />
          <rect y="6.66" width="30" height="2.22" fill="#FFFFFF" />
          <rect y="11.11" width="30" height="2.22" fill="#FFFFFF" />
          <rect y="15.55" width="30" height="2.22" fill="#FFFFFF" />
          <rect width="11.1" height="11.1" fill="#0D5EAF" />
          <rect x="4.45" width="2.2" height="11.1" fill="#FFFFFF" />
          <rect y="4.45" width="11.1" height="2.2" fill="#FFFFFF" />
        </svg>
      );
    case "UA":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#0057B7" />
          <rect y="10" width="30" height="10" fill="#FFD700" />
        </svg>
      );
    case "HR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#FF0000" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#171796" />
          <rect x="12" y="6.2" width="6" height="7.2" rx="1" fill="#FF0000" />
          <rect x="13.5" y="7.5" width="1.5" height="1.5" fill="#FFFFFF" />
          <rect x="15" y="9" width="1.5" height="1.5" fill="#FFFFFF" />
          <rect x="13.5" y="10.5" width="1.5" height="1.5" fill="#FFFFFF" />
        </svg>
      );
    case "BR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#009C3B" />
          <polygon points="15,2.5 27,10 15,17.5 3,10" fill="#FFDF00" />
          <circle cx="15" cy="10" r="4.3" fill="#002776" />
          <path d="M11,9.5 Q15,8 19,10.8" stroke="#FFFFFF" strokeWidth="1" fill="none" />
        </svg>
      );
    case "AR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#74ACDF" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#74ACDF" />
          <circle cx="15" cy="10" r="2.2" fill="#F6B40E" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          {[0, 3.1, 6.2, 9.3, 12.4, 15.5, 18.6].map((y) => (
            <rect key={y} y={y} width="30" height="1.55" fill="#B22234" />
          ))}
          <rect width="13" height="10.8" fill="#3C3B6E" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="7.5" height="20" fill="#FF0000" />
          <rect x="7.5" width="15" height="20" fill="#FFFFFF" />
          <rect x="22.5" width="7.5" height="20" fill="#FF0000" />
          <polygon points="15,4.5 16.5,8.5 19.5,8 17.3,11 18.3,13 15.7,12.5 15.7,15.5 14.3,15.5 14.3,12.5 11.7,13 12.7,11 10.5,8 13.5,8.5" fill="#FF0000" />
        </svg>
      );
    case "MX":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#006847" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#CE1126" />
          <circle cx="15" cy="10" r="2.3" fill="#8B5A2B" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#006C35" />
          <rect x="6" y="7" width="18" height="2.4" rx="1" fill="#FFFFFF" />
          <rect x="7.5" y="12" width="15" height="1.4" rx="0.7" fill="#FFFFFF" />
        </svg>
      );
    case "NO":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#BA0C2F" />
          <rect x="8" width="5" height="20" fill="#FFFFFF" />
          <rect y="7.5" width="30" height="5" fill="#FFFFFF" />
          <rect x="9.3" width="2.4" height="20" fill="#00205B" />
          <rect y="8.8" width="30" height="2.4" fill="#00205B" />
        </svg>
      );
    case "SE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#006AA7" />
          <rect x="8.5" width="4" height="20" fill="#FECC00" />
          <rect y="8" width="30" height="4" fill="#FECC00" />
        </svg>
      );
    case "PL":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#FFFFFF" />
          <rect y="10" width="30" height="10" fill="#DC143C" />
        </svg>
      );
    case "UY":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          {[2.2, 6.6, 11.1, 15.5].map((y) => (
            <rect key={y} y={y} width="30" height="2.2" fill="#0038A8" />
          ))}
          <rect width="11" height="11" fill="#FFFFFF" />
          <circle cx="5.5" cy="5.5" r="2.7" fill="#FCD116" />
        </svg>
      );
    case "NG":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#008751" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#008751" />
        </svg>
      );
    case "EG":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#CE1126" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#111111" />
          <circle cx="15" cy="10" r="1.9" fill="#C09300" />
        </svg>
      );
    case "MA":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#C1272D" />
          <polygon points="15,5.5 16.5,10 21,10 17.2,12.5 18.6,16.5 15,14 11.4,16.5 12.8,12.5 9,10 13.5,10" fill="none" stroke="#006233" strokeWidth="1.5" />
        </svg>
      );
    case "KR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="4.5" fill="#CD2E3A" />
          <path d="M10.5,10 A4.5,4.5 0 0,0 19.5,10 A2.25,2.25 0 0,0 15,10 A2.25,2.25 0 0,1 10.5,10 Z" fill="#0047A0" />
        </svg>
      );
    case "RS":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#C6363C" />
          <rect y="6.67" width="30" height="6.67" fill="#0C4076" />
          <rect y="13.34" width="30" height="6.66" fill="#FFFFFF" />
          <rect x="8.5" y="6" width="4" height="6" rx="0.8" fill="#F5D033" />
        </svg>
      );
    case "BA":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#002395" />
          <polygon points="9,0 24,0 24,20" fill="#FECB00" />
          <circle cx="9.5" cy="4" r="1" fill="#FFFFFF" />
          <circle cx="12.5" cy="8" r="1" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1" fill="#FFFFFF" />
          <circle cx="18.5" cy="16" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "GE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect x="13" width="4" height="20" fill="#FF0000" />
          <rect y="8" width="30" height="4" fill="#FF0000" />
          <rect x="5" y="3" width="2.6" height="2.6" fill="#FF0000" />
          <rect x="22.4" y="3" width="2.6" height="2.6" fill="#FF0000" />
          <rect x="5" y="14.4" width="2.6" height="2.6" fill="#FF0000" />
          <rect x="22.4" y="14.4" width="2.6" height="2.6" fill="#FF0000" />
        </svg>
      );
    case "WLS":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#FFFFFF" />
          <rect y="10" width="30" height="10" fill="#00AB39" />
          <circle cx="15" cy="10" r="4.2" fill="#D30731" />
        </svg>
      );
    case "IE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#169B62" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#FF883E" />
        </svg>
      );
    case "NIR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect x="12.5" width="5" height="20" fill="#CF142B" />
          <rect y="7.5" width="30" height="5" fill="#CF142B" />
          <circle cx="15" cy="10" r="2.6" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="1.4" fill="#CF142B" />
        </svg>
      );
    case "CO":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#FCD116" />
          <rect y="10" width="30" height="5" fill="#003893" />
          <rect y="15" width="30" height="5" fill="#CE1126" />
        </svg>
      );
    case "CL":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#FFFFFF" />
          <rect y="10" width="30" height="10" fill="#D52B1E" />
          <rect width="10" height="10" fill="#0039A6" />
          <circle cx="5" cy="5" r="2" fill="#FFFFFF" />
        </svg>
      );
    case "EC":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#FFD100" />
          <rect y="10" width="30" height="5" fill="#0033A0" />
          <rect y="15" width="30" height="5" fill="#EF3340" />
          <circle cx="15" cy="10" r="2.2" fill="#8B5A2B" />
        </svg>
      );
    case "PY":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#D52B1E" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#0038A8" />
          <circle cx="15" cy="10" r="1.9" fill="#FCD116" />
        </svg>
      );
    case "PE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#D91023" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#D91023" />
        </svg>
      );
    case "VE":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#CF142B" />
          <rect y="0" width="30" height="6.67" fill="#FFCC00" />
          <rect y="6.67" width="30" height="6.67" fill="#00247D" />
          <rect y="13.34" width="30" height="6.66" fill="#CF142B" />
          <path d="M10,11.5 Q15,8 20,11.5" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="1.5 1.5" fill="none" />
        </svg>
      );
    case "CR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#002B7F" />
          <rect y="3.3" width="30" height="13.4" fill="#FFFFFF" />
          <rect y="6.6" width="30" height="6.8" fill="#CE1126" />
        </svg>
      );
    case "JM":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#009B3A" />
          <polygon points="0,0 13,10 0,20" fill="#111111" />
          <polygon points="30,0 17,10 30,20" fill="#111111" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FED100" strokeWidth="3.2" />
        </svg>
      );
    case "CI":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#F77F00" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#009E60" />
        </svg>
      );
    case "CM":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#007A5E" />
          <rect x="10" width="10" height="20" fill="#CE1126" />
          <rect x="20" width="10" height="20" fill="#FCD116" />
          <circle cx="15" cy="10" r="2.2" fill="#FCD116" />
        </svg>
      );
    case "SN":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#00853F" />
          <rect x="10" width="10" height="20" fill="#FDEF42" />
          <rect x="20" width="10" height="20" fill="#E31B23" />
          <circle cx="15" cy="10" r="2.2" fill="#00853F" />
        </svg>
      );
    case "GH":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#CE1126" />
          <rect y="6.67" width="30" height="6.67" fill="#FCD116" />
          <rect y="13.34" width="30" height="6.66" fill="#006B3F" />
          <circle cx="15" cy="10" r="2.1" fill="#111111" />
        </svg>
      );
    case "DZ":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="15" height="20" fill="#006233" />
          <rect x="15" width="15" height="20" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="4.2" fill="#D21034" />
          <circle cx="16.3" cy="10" r="3.2" fill="#FFFFFF" />
          <circle cx="17.2" cy="10" r="1.2" fill="#D21034" />
        </svg>
      );
    case "GA":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#009E60" />
          <rect y="6.67" width="30" height="6.67" fill="#FCD116" />
          <rect y="13.34" width="30" height="6.66" fill="#3A75C4" />
        </svg>
      );
    case "GN":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#CE1126" />
          <rect x="10" width="10" height="20" fill="#FCD116" />
          <rect x="20" width="10" height="20" fill="#009460" />
        </svg>
      );
    case "ML":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#14B53A" />
          <rect x="10" width="10" height="20" fill="#FCD116" />
          <rect x="20" width="10" height="20" fill="#CE1126" />
        </svg>
      );
    case "TG":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#006A4E" />
          <rect y="4" width="30" height="4" fill="#FFCE00" />
          <rect y="12" width="30" height="4" fill="#FFCE00" />
          <rect width="12" height="12" fill="#D21034" />
          <circle cx="6" cy="6" r="2.3" fill="#FFFFFF" />
        </svg>
      );
    case "CD":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#007FFF" />
          <path d="M0,18 L28,0" stroke="#F7D618" strokeWidth="6" />
          <path d="M0,18 L28,0" stroke="#CE1021" strokeWidth="3.6" />
          <circle cx="5.5" cy="5" r="2.1" fill="#F7D618" />
        </svg>
      );
    case "TN":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#E70013" />
          <circle cx="15" cy="10" r="5" fill="#FFFFFF" />
          <circle cx="15.3" cy="10" r="3.4" fill="#E70013" />
          <circle cx="16.3" cy="10" r="2.7" fill="#FFFFFF" />
          <circle cx="17.2" cy="10" r="1.1" fill="#E70013" />
        </svg>
      );
    case "LR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          {[0, 3.6, 7.2, 10.8, 14.4, 18].map((y) => (
            <rect key={y} y={y} width="30" height="1.9" fill="#BF0A30" />
          ))}
          <rect width="11" height="10.8" fill="#002868" />
          <circle cx="5.5" cy="5.4" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case "DK":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#C60C30" />
          <rect x="8.5" width="3.5" height="20" fill="#FFFFFF" />
          <rect y="8.25" width="30" height="3.5" fill="#FFFFFF" />
        </svg>
      );
    case "CH":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#D52B1E" />
          <rect x="13" y="4.5" width="4" height="11" fill="#FFFFFF" />
          <rect x="9.5" y="8" width="11" height="4" fill="#FFFFFF" />
        </svg>
      );
    case "AT":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#ED2939" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#ED2939" />
        </svg>
      );
    case "CZ":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="10" fill="#FFFFFF" />
          <rect y="10" width="30" height="10" fill="#D7141A" />
          <polygon points="0,0 14,10 0,20" fill="#11457E" />
        </svg>
      );
    case "SK":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#FFFFFF" />
          <rect y="6.67" width="30" height="6.67" fill="#0B4EA2" />
          <rect y="13.34" width="30" height="6.66" fill="#EE1C25" />
          <rect x="7" y="5.5" width="5" height="7" rx="1.2" fill="#EE1C25" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
      );
    case "SI":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#FFFFFF" />
          <rect y="6.67" width="30" height="6.67" fill="#005DA4" />
          <rect y="13.34" width="30" height="6.66" fill="#ED1C24" />
          <rect x="5.5" y="4.5" width="4.2" height="5" rx="1" fill="#005DA4" stroke="#FFFFFF" strokeWidth="0.8" />
        </svg>
      );
    case "RO":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="10" height="20" fill="#002B7F" />
          <rect x="10" width="10" height="20" fill="#FCD116" />
          <rect x="20" width="10" height="20" fill="#CE1126" />
        </svg>
      );
    case "BG":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#FFFFFF" />
          <rect y="6.67" width="30" height="6.67" fill="#00966E" />
          <rect y="13.34" width="30" height="6.66" fill="#D62612" />
        </svg>
      );
    case "HU":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#CD2A3E" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#436F4D" />
        </svg>
      );
    case "FI":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect x="8.5" width="4.5" height="20" fill="#003580" />
          <rect y="7.75" width="30" height="4.5" fill="#003580" />
        </svg>
      );
    case "IS":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#02529C" />
          <rect x="8" width="5" height="20" fill="#FFFFFF" />
          <rect y="7.5" width="30" height="5" fill="#FFFFFF" />
          <rect x="9.3" width="2.4" height="20" fill="#DC1E35" />
          <rect y="8.8" width="30" height="2.4" fill="#DC1E35" />
        </svg>
      );
    case "ME":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#D4AF37" />
          <rect x="1.5" y="1.5" width="27" height="17" fill="#C40308" />
          <circle cx="15" cy="10" r="3.4" fill="#D4AF37" />
        </svg>
      );
    case "MK":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#D20000" />
          <path d="M0,0 L30,20 M30,0 L0,20 M15,0 L15,20 M0,10 L30,10" stroke="#FFE600" strokeWidth="2.4" />
          <circle cx="15" cy="10" r="4" fill="#FFE600" stroke="#D20000" strokeWidth="1" />
        </svg>
      );
    case "AL":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#E41E20" />
          <polygon points="15,4.5 19,10 15,15.5 11,10" fill="#111111" />
        </svg>
      );
    case "XK":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#244AA5" />
          <polygon points="15,6.5 19.5,11 15,15.5 10.5,11" fill="#D0A650" />
          <path d="M10.5,5 Q15,3 19.5,5" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="1.4 1.4" fill="none" />
        </svg>
      );
    case "RU":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#FFFFFF" />
          <rect y="6.67" width="30" height="6.67" fill="#0039A6" />
          <rect y="13.34" width="30" height="6.66" fill="#D52B1E" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="5" fill="#BC002D" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#00008B" />
          <rect width="13" height="9.5" fill="#012169" />
          <rect x="5.5" width="2" height="9.5" fill="#FFFFFF" />
          <rect y="3.75" width="13" height="2" fill="#FFFFFF" />
          <rect x="6" width="1" height="9.5" fill="#C8102E" />
          <rect y="4.25" width="13" height="1" fill="#C8102E" />
          <circle cx="22.5" cy="6" r="1.2" fill="#FFFFFF" />
          <circle cx="25" cy="10" r="1.2" fill="#FFFFFF" />
          <circle cx="20.5" cy="11.5" r="1.2" fill="#FFFFFF" />
          <circle cx="22.5" cy="15.5" r="1.2" fill="#FFFFFF" />
          <circle cx="7" cy="14.5" r="1.7" fill="#FFFFFF" />
        </svg>
      );
    case "NZ":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#00247D" />
          <rect width="13" height="9.5" fill="#012169" />
          <rect x="5.5" width="2" height="9.5" fill="#FFFFFF" />
          <rect y="3.75" width="13" height="2" fill="#FFFFFF" />
          <rect x="6" width="1" height="9.5" fill="#CC142B" />
          <rect y="4.25" width="13" height="1" fill="#CC142B" />
          <circle cx="22" cy="5.5" r="1.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
          <circle cx="25" cy="9.5" r="1.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
          <circle cx="19.5" cy="10.5" r="1.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
          <circle cx="22" cy="15" r="1.4" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
        </svg>
      );
    case "LY":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="5" fill="#E70013" />
          <rect y="5" width="30" height="10" fill="#111111" />
          <rect y="15" width="30" height="5" fill="#239E46" />
          <circle cx="14.5" cy="10" r="2.6" fill="#FFFFFF" />
          <circle cx="15.4" cy="10" r="2.1" fill="#111111" />
          <circle cx="17.2" cy="10" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case "IR":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#239F40" />
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          <rect y="13.34" width="30" height="6.66" fill="#DA0000" />
          <circle cx="15" cy="10" r="1.9" fill="#DA0000" />
        </svg>
      );
    case "UZ":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.3" fill="#0099B5" />
          <rect y="6.3" width="30" height="0.7" fill="#CE1126" />
          <rect y="7" width="30" height="6" fill="#FFFFFF" />
          <rect y="13" width="30" height="0.7" fill="#CE1126" />
          <rect y="13.7" width="30" height="6.3" fill="#1EB53A" />
          <circle cx="5.5" cy="3.2" r="1.6" fill="#FFFFFF" />
          <circle cx="6.2" cy="3.2" r="1.3" fill="#0099B5" />
        </svg>
      );
    case "AM":
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="6.67" fill="#D90012" />
          <rect y="6.67" width="30" height="6.67" fill="#0033A0" />
          <rect y="13.34" width="30" height="6.66" fill="#F2A800" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 30 20" className={common} {...ariaProps}>
          <rect width="30" height="20" fill="#6E6E73" />
          <text
            x="15"
            y="13.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
          >
            {String(code).slice(0, 3)}
          </text>
        </svg>
      );
  }
}
