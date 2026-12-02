import Image from "next/image";
import Link from "next/link";
export function Logo({ height = 34, href = "/" }: { height?: number; href?: string }) {
  return (
    <Link href={href} aria-label="CertPath home" className="inline-flex items-center">
      <Image src="/brand/certpath-logo.png" alt="CertPath" width={Math.round(height * (670 / 133))} height={height} priority style={{ height, width: "auto" }} />
    </Link>
  );
}
