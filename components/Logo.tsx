import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src="/logo.png"
        alt="OpenMed"
        width={1178}
        height={662}
        priority
        className="h-14 w-auto object-contain"
      />
    </Link>
  );
}
