
export default function Hero() {
  return (
    <div className="mx-auto w-full max-w-6xl text-center">
      <div className="mb-9 flex items-center justify-center gap-5">
        <span className="h-[2px] w-14 bg-primary" />

        <p className="text-sm font-extrabold tracking-[0.3em] text-foreground sm:text-base">
          DEVELOPER PORTFOLIO
        </p>

        <span className="h-[2px] w-14 bg-primary" />
      </div>

      <h1 className="hero-title">
        Building Digital
        <br />
        Solutions Through
        <br />
        <span className="hero-accent">Technology.</span>
      </h1>

      {/* Professional roles */}
      <p className="mt-8 text-base font-bold text-foreground sm:text-lg md:text-xl">
        <span>Software Developer</span>
        <span className="mx-3 text-primary sm:mx-5">|</span>
        <span>System Analyst</span>
        <span className="mx-3 text-primary sm:mx-5">|</span>
        <span>PHP · Yii2 · Laravel</span>
      </p>
    </div>
  );
}
