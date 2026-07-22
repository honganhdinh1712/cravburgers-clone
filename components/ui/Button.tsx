type ButtonProps = {
  /** Additional classes forwarded to the root element. */
  className?: string;
  /** Button style
   * - `true`: Red background, white text, black hover
   * - `false`: Transparent background, black text, border, red hover
   */
  primary?: boolean;
  /** Button content */
  icon?: React.ReactNode;
  children: React.ReactNode;
};

export default function Button({
  className = "",
  primary = false,
  icon,  
  children,
}: ButtonProps) {
  return (
    <button
      className={`${className} ${primary ? "bg-red text-beige hover:bg-black" : "bg-transparent text-black border border-black/20"} font-mouse-memoirs hover:scale-105 transition-all duration-300 flex items-center gap-[1vw] max-md:gap-[3vw] text-[1.3vw] max-md:text-[4vw] uppercase tracking-wide px-[1.6vw] py-[.5vw] max-md:px-[5vw] max-md:py-[1.8vw] group rounded-full`}
    >
      <span className="overflow-hidden relative inline-block">
        <span className="block group-hover:-translate-y-full translate-y-0 transition-all duration-300">
          {children}
        </span>
        <span
          className="block absolute inset-0 w-full h-full group-hover:translate-y-0 translate-y-full transition-all duration-300"
          aria-hidden="true"
        >
          {children}
        </span>
        <span className="relative shrink-0 w-[1.2vw] h-[1.2vw] max-md:w-[3.5vw] max-md:h-[3.5vw]">
          {icon}
        </span>
      </span>
    </button>
  );
}
