import Link from "next/link";

export function SiteNav() {
  return (
    <nav className="h-12 px-4 sm:px-6 lg:px-12 flex items-center justify-between bg-[var(--color-card)] border-b border-[var(--color-line)]">
      <div className="hidden sm:flex gap-6 text-[13px] font-medium text-[var(--color-ink3)]">
        <Link href="#courts" className="hover:text-[var(--color-ink)] transition-colors">
          Courts
        </Link>
        <Link href="#book" className="hover:text-[var(--color-ink)] transition-colors">
          Book now
        </Link>
        <Link href="#reviews" className="hover:text-[var(--color-ink)] transition-colors">
          Reviews
        </Link>
      </div>
      <Link
        href="#book"
        className="ml-auto bg-[var(--color-accent)] text-black px-4 py-1.5 rounded-md text-xs font-bold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-px shadow-[0_2px_8px_rgb(0_200_83_/_0.25)]"
      >
        Reserve a slot
      </Link>
    </nav>
  );
}
