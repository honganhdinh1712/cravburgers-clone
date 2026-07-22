import Image from "next/image";
import Link from "next/link";

/**
 * Renders the brand logo as an image, optionally accompanied by the brand name.
 *
 * When an `href` is provided (default: `/`), the entire logo is wrapped in a
 * Next.js `<Link>` so that clicking it navigates to the given route.
 *
 * @example
 * ```tsx
 * <Logo />
 * <Logo href="/menu" width={160} text={"CRAV"} />
 * ```
 */
type LogoProps = {
  /** Link destination — set to `undefined` to render a plain `<div>`. */
  href?: string;
  /** Additional classes forwarded to the root element. */
  className?: string;
  /** Image width in pixels. */
  width?: number;
  /** Image height in pixels. */
  height?: number;
  /** The brand name */
  text?: string;
};

export default function Logo({
  href = "/",
  className = "",
  width = 120,
  height = 40,
  text = "",
}: LogoProps) {
  const content = (
    <div className={`flex items-center gap-2 ${className}`}>
        <span className="font-modak hover:scale-105 transition-all duration-300 text-red text-stroke-small text-[4vw] max-md:text-[10vw] leading-none">{text}</span>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
