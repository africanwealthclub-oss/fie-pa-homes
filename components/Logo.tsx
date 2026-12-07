import Link from "next/link";

/** Logo mark: FP monogram badge + short "Fie Pa" wordmark.
 *  Never the full business name as header text (pipeline rule). */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[10px] bg-brand font-display font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      FP
    </span>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Fie Pa Homes — home">
      <LogoMark />
      <span
        className={`font-display text-[22px] font-bold leading-none ${
          dark ? "text-white" : "text-brand"
        }`}
      >
        Fie Pa
      </span>
    </Link>
  );
}
