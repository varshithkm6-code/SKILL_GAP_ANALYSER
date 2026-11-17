"use client";

import React from "react";
import { ExternalLink, GraduationCap, Trophy, Code2, BookOpen } from "lucide-react";

export type PlatformType = "Coursera" | "Unstop" | "Decode" | "NPTEL / Swayam" | "GeeksforGeeks" | "freeCodeCamp";

interface PlatformConfig {
  name: PlatformType;
  brandColor: string;
  neonVariant: "blue" | "amber" | "purple" | "emerald";
  neonClass: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  iconBg: string;
  iconColor: string;
  iconGlow: string;
  tagline: string;
  role: string;
  actionText: string;
  defaultUrl: string;
  getUrl: (query?: string) => string;
}

export const PLATFORM_CONFIGS: Record<PlatformType, PlatformConfig> = {
  Coursera: {
    name: "Coursera",
    brandColor: "#0056D2", // Coursera Signature Royal Blue
    neonVariant: "blue",
    neonClass: "btn-pill-neon-blue",
    badgeBg: "bg-blue-50/90 dark:bg-[#002866]/50",
    badgeText: "text-[#0056D2] dark:text-[#38BDF8]",
    badgeBorder: "border-[#0056D2]/40 dark:border-[#0056D2]/70",
    iconBg: "bg-[#0056D2] text-white shadow-[0_0_10px_rgba(0,86,210,0.5)]",
    iconColor: "text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.85)]",
    iconGlow: "drop-shadow-[0_0_6px_rgba(0,86,210,0.7)]",
    tagline: "Industry & University Professional Certifications",
    role: "Learn & Certify",
    actionText: "Certify on Coursera",
    defaultUrl: "https://www.coursera.org",
    getUrl: (q) =>
      q
        ? `https://www.coursera.org/search?query=${encodeURIComponent(q + " certification")}`
        : "https://www.coursera.org",
  },
  Unstop: {
    name: "Unstop",
    brandColor: "#F59E0B", // Unstop Golden Amber
    neonVariant: "amber",
    neonClass: "btn-pill-neon-amber",
    badgeBg: "bg-amber-50/90 dark:bg-[#78350F]/40",
    badgeText: "text-[#B45309] dark:text-[#FBBF24]",
    badgeBorder: "border-[#F59E0B]/50 dark:border-[#F59E0B]/70",
    iconBg: "bg-[#F59E0B] text-slate-950 font-black shadow-[0_0_10px_rgba(245,158,11,0.5)]",
    iconColor: "text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.85)]",
    iconGlow: "drop-shadow-[0_0_6px_rgba(245,158,11,0.75)]",
    tagline: "Coding Battles, Hiring Hackathons & Competitions",
    role: "Practice & Compete",
    actionText: "Compete on Unstop",
    defaultUrl: "https://unstop.com",
    getUrl: (q) =>
      q
        ? `https://unstop.com/search?query=${encodeURIComponent(q)}`
        : "https://unstop.com/hackathons",
  },
  Decode: {
    name: "Decode",
    brandColor: "#A855F7", // Decode Electric Violet (matches user image 1:1)
    neonVariant: "purple",
    neonClass: "btn-pill-neon-purple",
    badgeBg: "bg-purple-50/90 dark:bg-[#4C1D95]/40",
    badgeText: "text-[#7C3AED] dark:text-[#C084FC]",
    badgeBorder: "border-[#A855F7]/50 dark:border-[#A855F7]/70",
    iconBg: "bg-[#7C3AED] text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]",
    iconColor: "text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.85)]",
    iconGlow: "drop-shadow-[0_0_6px_rgba(168,85,247,0.8)]",
    tagline: "Full-Stack Project Labs & Practical Sandboxes",
    role: "Build & Deploy",
    actionText: "Build on Decode",
    defaultUrl: "https://decodr.in",
    getUrl: () => "https://decodr.in",
  },
  "NPTEL / Swayam": {
    name: "NPTEL / Swayam",
    brandColor: "#059669",
    neonVariant: "emerald",
    neonClass: "btn-pill-neon-emerald",
    badgeBg: "bg-emerald-50 dark:bg-emerald-950/40",
    badgeText: "text-emerald-700 dark:text-emerald-300",
    badgeBorder: "border-emerald-500/40",
    iconBg: "bg-emerald-600 text-white",
    iconColor: "text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.85)]",
    iconGlow: "drop-shadow-[0_0_5px_rgba(5,150,105,0.5)]",
    tagline: "Government & IIT Accredited Courses",
    role: "Academic Credit",
    actionText: "Swayam Portal",
    defaultUrl: "https://swayam.gov.in",
    getUrl: (q) =>
      q
        ? `https://swayam.gov.in/explorer?category=${encodeURIComponent(q)}`
        : "https://swayam.gov.in",
  },
  GeeksforGeeks: {
    name: "GeeksforGeeks",
    brandColor: "#15803D",
    neonVariant: "emerald",
    neonClass: "btn-pill-neon-emerald",
    badgeBg: "bg-green-50 dark:bg-green-950/40",
    badgeText: "text-green-700 dark:text-green-300",
    badgeBorder: "border-green-500/40",
    iconBg: "bg-green-600 text-white",
    iconColor: "text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.85)]",
    iconGlow: "drop-shadow-[0_0_5px_rgba(21,128,61,0.5)]",
    tagline: "DSA & Interview Preparation Labs",
    role: "Code Practice",
    actionText: "Practice on GFG",
    defaultUrl: "https://www.geeksforgeeks.org",
    getUrl: (q) =>
      q
        ? `https://www.geeksforgeeks.org/search/?q=${encodeURIComponent(q)}`
        : "https://www.geeksforgeeks.org",
  },
  freeCodeCamp: {
    name: "freeCodeCamp",
    brandColor: "#0A0A23",
    neonVariant: "purple",
    neonClass: "btn-pill-neon-purple",
    badgeBg: "bg-slate-100 dark:bg-slate-800",
    badgeText: "text-slate-900 dark:text-slate-100",
    badgeBorder: "border-slate-300 dark:border-slate-700",
    iconBg: "bg-slate-900 text-white",
    iconColor: "text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.85)]",
    iconGlow: "",
    tagline: "100% Free Verified Web Certifications",
    role: "Free Course",
    actionText: "Learn on fCC",
    defaultUrl: "https://www.freecodecamp.org",
    getUrl: () => "https://www.freecodecamp.org/learn",
  },
};

/**
 * Authentic brand icon with vibrant specific colors matching the user request
 */
export function PlatformIcon({
  platform,
  className = "w-4 h-4",
}: {
  platform: PlatformType;
  className?: string;
}) {
  const config = PLATFORM_CONFIGS[platform] || PLATFORM_CONFIGS.Coursera;

  switch (platform) {
    case "Coursera":
      // Royal Coursera Blue
      return <GraduationCap className={`${className} ${config.iconColor}`} />;
    case "Unstop":
      // Vibrant Golden Amber
      return <Trophy className={`${className} ${config.iconColor}`} />;
    case "Decode":
      // Electric Neon Violet (matches reference image glow)
      return <Code2 className={`${className} ${config.iconColor}`} />;
    default:
      return <BookOpen className={`${className} ${config.iconColor}`} />;
  }
}

/**
 * Neon Pill Button - 1:1 replica of the user's uploaded reference image
 * Features: Dark outer capsule rim, iridescent radial gradient core, top specular sheen, ambient glowing aura
 */
export function NeonPillButton({
  href,
  onClick,
  children,
  variant = "purple",
  size = "md",
  className = "",
  target = "_blank",
  icon,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "purple" | "blue" | "amber" | "emerald";
  size?: "sm" | "md" | "lg";
  className?: string;
  target?: string;
  icon?: React.ReactNode;
}) {
  const variantClass = {
    purple: "btn-pill-neon-purple",
    blue: "btn-pill-neon-blue",
    amber: "btn-pill-neon-amber",
    emerald: "btn-pill-neon-emerald",
  }[variant];

  const sizeClass = {
    sm: "btn-pill-neon-sm",
    md: "btn-pill-neon-md",
    lg: "btn-pill-neon-lg",
  }[size];

  const combinedClass = `btn-pill-neon ${variantClass} ${sizeClass} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel="noopener noreferrer"
        className={combinedClass}
      >
        {icon && <span className="shrink-0 flex items-center">{icon}</span>}
        <span className="font-bold text-white tracking-wide">{children}</span>
        {target === "_blank" && (
          <ExternalLink className="w-3.5 h-3.5 opacity-85 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ml-1 shrink-0 text-white" />
        )}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combinedClass}>
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}
      <span className="font-bold text-white tracking-wide">{children}</span>
    </button>
  );
}

interface PlatformBadgeProps {
  platform: PlatformType;
  skillQuery?: string;
  customUrl?: string;
  badgeText?: string;
  size?: "sm" | "md" | "lg";
  variant?: "badge" | "neon-pill";
  clickable?: boolean;
  showRole?: boolean;
}

export function PlatformBadge({
  platform,
  skillQuery,
  customUrl,
  badgeText,
  size = "sm",
  variant = "neon-pill", // Default to neon-pill style matching reference image!
  clickable = true,
  showRole = false,
}: PlatformBadgeProps) {
  const config = PLATFORM_CONFIGS[platform] || PLATFORM_CONFIGS.Coursera;
  const targetUrl = customUrl || config.getUrl(skillQuery);

  // Build authentic label like "Coursera · DeepLearning.AI"
  let label = config.name as string;
  if (badgeText) {
    label = badgeText.toLowerCase().includes(config.name.toLowerCase())
      ? badgeText
      : `${config.name} · ${badgeText}`;
  } else if (skillQuery) {
    label = `${config.name} · ${skillQuery}`;
  } else {
    label = config.actionText;
  }

  // Neon Pill variant (Default & 1:1 match to reference image)
  if (variant === "neon-pill") {
    return (
      <NeonPillButton
        href={clickable ? targetUrl : undefined}
        variant={config.neonVariant}
        size={size}
        icon={
          <PlatformIcon platform={platform} className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
        }
      >
        {label}
      </NeonPillButton>
    );
  }

  // Fallback classic badge
  const sizeClasses = {
    sm: "px-2.5 py-1 text-[11px] gap-1.5 rounded-full",
    md: "px-3 py-1.5 text-xs gap-2 rounded-full",
    lg: "px-4 py-2 text-sm gap-2.5 rounded-full",
  }[size];

  const content = (
    <span
      className={`inline-flex items-center font-bold border transition-all ${config.badgeBg} ${config.badgeText} ${config.badgeBorder} ${sizeClasses} ${
        clickable ? "hover:scale-[1.04] hover:shadow-md cursor-pointer group" : ""
      }`}
      title={`${config.name} · ${config.tagline} (Click to open directly)`}
    >
      <span className="shrink-0 flex items-center justify-center">
        <PlatformIcon platform={platform} className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
      </span>
      <span>{label}</span>
      {showRole && (
        <span className="opacity-75 font-normal">({config.role})</span>
      )}
      {clickable && (
        <ExternalLink className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100 transition-opacity ml-0.5 shrink-0" />
      )}
    </span>
  );

  if (clickable) {
    return (
      <a
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return content;
}
