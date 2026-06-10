import Image from "next/image";
import { site } from "@/config/site";

interface LogoProps {
  /** Kept for footer usage on dark backgrounds — logo has a built-in white background. */
  light?: boolean;
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Image
      src="/logo.png"
      alt={site.name}
      width={698}
      height={698}
      className={`h-9 w-auto md:h-10 ${className}`}
      priority
    />
  );
}
