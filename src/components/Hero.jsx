import { Reveal } from './Reveal'
import { scrollToEl } from '../lib/scroll'
import heroCosmos from '../assets/hero-cosmos.webp'

// HERO — the entry into the cosmos. Deepest dark, the cosmic painting full-bleed,
// the wordmark resolving out of the darkness.
export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative z-[1] flex min-h-screen flex-col items-center justify-center px-6 pb-24 pt-32 text-center"
    >
      {/* Cosmic backdrop: Vishnu reclining on Shesha over the golden dawn. */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={heroCosmos}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            objectPosition: 'center 46%',
            transformOrigin: 'center center',
            animation: 'kkenburns 38s ease-in-out infinite alternate',
          }}
        />
        {/* Pulsing dawn bloom at the horizon */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 44% at 50% 84%, rgba(255,201,99,.34), transparent 58%)',
            mixBlendMode: 'screen',
            animation: 'kbreathe 7.5s ease-in-out infinite',
          }}
        />
        {/* Drifting violet nebula glow */}
        <div
          className="absolute inset-[-10%]"
          style={{
            background:
              'radial-gradient(ellipse 50% 40% at 22% 30%, rgba(58,46,140,.32), transparent 60%)',
            mixBlendMode: 'screen',
            animation: 'kdrift 26s ease-in-out infinite',
          }}
        />
        {/* Vignette that grounds the text and blends into the page below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,10,31,.5) 0%, rgba(11,10,31,.12) 28%, rgba(11,10,31,.06) 52%, rgba(11,10,31,.6) 86%, #0B0A1F 100%)',
          }}
        />
      </div>

      <Reveal delay={0.15} duration={1.6} className="relative z-[2]">
        <div
          className="mb-2.5 font-rozha text-[clamp(20px,2.8vw,32px)] text-gold opacity-90"
          style={{ textShadow: '0 0 34px rgba(231,178,60,.6)' }}
        >
          कहानी
        </div>
        <h1
          className="m-0 font-medium leading-[.96]"
          style={{ textShadow: '0 8px 60px rgba(0,0,0,.55), 0 0 50px rgba(231,178,60,.38)' }}
        >
          <span className="font-cormorant font-medium text-[clamp(58px,10vw,132px)] text-parchment">
            Kahaani
          </span>
          <span className="ml-[.05em] font-cormorant font-medium italic text-[clamp(50px,8.4vw,116px)] text-gold">
            Unfolded
          </span>
        </h1>
      </Reveal>

      <Reveal
        as="p"
        delay={0.3}
        duration={1.6}
        className="relative z-[2] mt-6 font-cormorant italic text-[clamp(21px,3vw,36px)] text-goldlight"
        style={{ letterSpacing: '.01em', textShadow: '0 2px 30px rgba(0,0,0,.6)' }}
      >
        Where every story teaches you to live.
      </Reveal>

      <Reveal
        as="p"
        delay={0.42}
        duration={1.6}
        className="relative z-[2] mt-3 font-mukta font-light text-[clamp(15px,1.9vw,21px)] text-mutedgold"
        style={{ letterSpacing: '.03em', textShadow: '0 2px 20px rgba(0,0,0,.65)' }}
      >
        जहाँ हर कहानी जीवन जीना सिखाती है
      </Reveal>

      {/* Faint Sanskrit prayer floating low */}
      <p
        className="absolute bottom-[118px] left-1/2 m-0 -translate-x-1/2 whitespace-nowrap font-tiro text-[clamp(16px,2vw,24px)]"
        style={{
          color: 'rgba(231,178,60,.55)',
          textShadow: '0 0 30px rgba(231,178,60,.4)',
        }}
      >
        तमसो मा ज्योतिर्गमय
      </p>

      {/* Scroll cue — click or press Enter to glide to the next section */}
      <button
        type="button"
        onClick={() => scrollToEl('#narrator')}
        aria-label="Scroll to the next section"
        className="group absolute bottom-10 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2.5 border-none bg-transparent p-2"
      >
        <span className="font-eb text-xs uppercase text-mutedgold transition-colors group-hover:text-goldlight" style={{ letterSpacing: '.42em' }}>
          scroll to begin
        </span>
        <span
          className="text-[18px] text-gold transition-transform group-hover:translate-y-1"
          style={{ animation: 'kbob 2.4s ease-in-out infinite' }}
        >
          ↓
        </span>
      </button>
    </section>
  )
}
