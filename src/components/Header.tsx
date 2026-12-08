
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    /* Centered logo; scrolls away with the page (not pinned). */
    <header className="relative z-10 w-full py-5">
      <div className="portfolio-container flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-3"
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

          <div className="text-2xl font-extrabold tracking-tight text-foreground">
            NR.MADA<span className="text-primary">.</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
