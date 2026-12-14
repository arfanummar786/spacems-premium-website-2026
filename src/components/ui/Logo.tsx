import Image from "next/image";
import Link from "next/link";

type Props = { variant?: "dark" | "light"; className?: string };

/** Official SpaceMS logo (from spacems.com). "light" is the white version for dark backgrounds. */
export function Logo({ variant = "dark", className = "" }: Props) {
  return (
    <Link href="/" aria-label="Space Management Systems – home" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={variant === "light" ? "/assets/logo/spacems-logo-footer.svg" : "/assets/logo/spacems-logo.svg"}
        alt="SpaceMS – Space Management Systems"
        width={148}
        height={40}
        unoptimized
        preload
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  );
}
