
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    /*
      Only the logo stays pinned. The header itself is transparent and lets
      clicks pass through, so the nav and content scrolling past stay usable.
    */
    <header className="pointer-events-none sticky top-0 z-20 w-full py-5">
      <div className="portfolio-container">
        <Link
          href="/"
          className="glass pointer-events-auto inline-flex items-center gap-3 rounded-full py-1 pl-1 pr-2"
          aria-label="NR.MADA Home"
        >
          <div className="profile-ring">
            <Image
              src="/images/profile.jpg"
              alt="Mada profile"
              width={64}
              height={64}
              priority
              className="h-16 w-16 rounded-full object-cover"
            />
          </div>

          <div className="border-r border-line pr-5">
            <div className="text-2xl font-extrabold tracking-tight text-foreground">
              NR.MADA<span className="text-primary">.</span>
            </div>

            <div className="text-[10px] font-bold tracking-[0.18em] text-muted">
              DEVELOPER PORTFOLIO
            </div>
          </div>
        </Link>
      </div>
    </header>
  );
}
