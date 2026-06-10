import Image from "next/image";
import { site } from "@/config/site";

interface LogoProps {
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
