export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-left sm:gap-3">
      <img
        src="/inclusiverse-logo.png"
        alt=""
        width={500}
        height={500}
        className="size-10 shrink-0 object-contain sm:size-12"
      />
      <span className="flex flex-col items-center text-center">
        <span className="brand-name text-[1.35rem] leading-none uppercase sm:text-[1.6rem]">
          Inclusiverse
        </span>
        <span className="brand-tagline -mt-1.5 text-base leading-tight sm:text-lg">
          Uniqueness Unites Us
        </span>
      </span>
    </span>
  );
}
