import Button from "../ui/Button";
import Logo from "../ui/Logo";

/**
 * Renders the header of website
 *
 * @example
 * ```tsx
 * <Header />
 * <Header className="bg-red-500" width={160} />
 * ```
 */
type HeaderProps = {
  /** Additional classes forwarded to the root element. */
  className?: string;
  /** Image width in pixels. */
  width?: number;
  /** Image height in pixels. */
  height?: number;
}

export default function Header({
  className = "",
}: HeaderProps) {
    return (
        <header className={`${className} flex w-full justify-between px-[2.5vw] py-[1vw]`}>
            {/* Left: Logo */}
            <Logo text="CRAV" />
            {/* Right: Menu */}
            <section className="flex items-center gap-[1vw] max-md:gap-[3vw]">
                <Button primary>BURGERS</Button>
                <Button>MENU</Button>
            </section>
        </header>
    )
}