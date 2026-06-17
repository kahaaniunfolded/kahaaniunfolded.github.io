// FOOTER — quiet, dark again, with gold trim and a thin glowing line.
export function Footer() {
  const linkClass =
    'font-eb text-[15px] text-mutedgold no-underline transition-colors hover:text-goldlight'

  return (
    <footer
      aria-label="Footer"
      className="relative z-[1] border-t border-[rgba(231,178,60,.18)] bg-cosmic px-[clamp(24px,6vw,96px)] pb-[54px] pt-[clamp(54px,7vw,90px)]"
    >
      {/* Thin glowing line across the top */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(231,178,60,.7) 50%, transparent)',
          boxShadow: '0 0 18px rgba(231,178,60,.5)',
        }}
      />

      <div className="mx-auto flex max-w-[1180px] flex-wrap items-start justify-between gap-10">
        <div className="max-w-[320px]">
          <div className="mb-3.5">
            <span className="font-rozha text-[30px] text-parchment">कहानी</span>
            <span className="ml-[.1em] font-cormorant text-[26px] italic text-gold">Unfolded</span>
          </div>
          <p className="m-0 font-eb text-[15px] leading-[1.7] text-mutedgold">
            Ancient stories, retold as practical wisdom for modern life &mdash; in the voice of the
            eternal witness.
          </p>
        </div>

        <div className="flex flex-wrap gap-[clamp(36px,6vw,72px)]">
          <div>
            <div
              className="mb-4 font-eb text-[12px] uppercase text-gold"
              style={{ letterSpacing: '.3em' }}
            >
              Explore
            </div>
            <div className="flex flex-col gap-[11px]">
              <a href="#" className={linkClass}>The Narrator</a>
              <a href="#" className={linkClass}>The Mission</a>
              <a href="#" className={linkClass}>Ebooks</a>
            </div>
          </div>
          <div>
            <div
              className="mb-4 font-eb text-[12px] uppercase text-gold"
              style={{ letterSpacing: '.3em' }}
            >
              Connect
            </div>
            <div className="flex flex-col gap-[11px]">
              <a href="https://instagram.com/KahaaniUnfolded" className={linkClass}>
                Instagram
              </a>
              <a href="#" className={linkClass}>YouTube</a>
              <a href="#" className={linkClass}>WhatsApp / Telegram</a>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer about Madhav */}
      <div className="mx-auto mt-10 max-w-[1180px]">
        <p className="m-0 max-w-[80ch] font-eb text-[14.5px] italic leading-[1.7] text-[#8A8298]">
          &ldquo;Sanjay,&rdquo; the eternal witness who narrates these stories, is the creation of{' '}
          <span className="ml-[2px] not-italic text-gold">Madhav</span>, whose vision is to carry the
          lessons of our sacred Indian history and dharma to the world.
        </p>
      </div>

      <div className="mx-auto mt-[30px] flex max-w-[1180px] flex-wrap items-center justify-between gap-4 border-t border-[rgba(231,178,60,.12)] pt-[26px]">
        <span className="font-eb text-[13px] text-[#6B6480]">
          &copy; 2026 KahaaniUnfolded. All stories, eternal.
        </span>
        <span
          className="font-rozha text-[24px] text-gold"
          style={{ textShadow: '0 0 24px rgba(231,178,60,.5)', letterSpacing: '.04em' }}
        >
          राधे राधे
        </span>
      </div>
    </footer>
  )
}
