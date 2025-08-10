import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className="w-10 h-10 flex items-center justify-center">
      <svg
        viewBox="0 0 40 40"
        className={cn("w-8 h-8 text-sky-600", className)}
        fill="currentColor"
        data-testid="logo"
      >
        {/* Magnifying glass handle */}
        <circle
          cx="16"
          cy="16"
          r="8"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="m21.5 21.5 4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Graph inside magnifying glass */}
        <path
          d="M12 18 L14 16 L16 17 L18 14"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="18" r="1" fill="currentColor" />
        <circle cx="14" cy="16" r="1" fill="currentColor" />
        <circle cx="16" cy="17" r="1" fill="currentColor" />
        <circle cx="18" cy="14" r="1" fill="currentColor" />
      </svg>
    </div>
  );
}
