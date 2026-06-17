import { Reveal } from './Reveal'
import { scrollToEl } from '../lib/scroll'
import cover1 from '../assets/cover1.jpg'

// Glide to the email signup and focus it, without fighting the smooth scroll.
function goToWaitlist() {
  scrollToEl('#join-email')
  setTimeout(() => {
    document.getElementById('join-email')?.focus({ preventScroll: true })
  }, 700)
}

// A book cover. When real art is supplied via `img` it's shown in the frame;
// otherwise we render a tasteful gradient placeholder carrying the title.
function CoverPlaceholder({ title, tint = 'saffron', img }) {
  const glow =
    tint === 'violet'
      ? 'radial-gradient(ellipse at 50% 30%, rgba(58,46,140,.4), transparent 66%)'
      : 'radial-gradient(ellipse at 50% 30%, rgba(247,122,30,.32), transparent 66%)'
  const frame =
    '0 36px 70px -28px rgba(0,0,0,.9), inset 0 0 0 1px rgba(231,178,60,.25)'
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-14%]"
        style={{ background: glow, filter: 'blur(6px)' }}
      />
      {img ? (
        <img
          src={img}
          alt={`Cover: ${title}`}
          className="relative block w-[min(240px,64vw)] rounded-[8px] object-cover [aspect-ratio:2/3]"
          style={{ boxShadow: frame }}
        />
      ) : (
        <div
          className="relative flex w-[min(240px,64vw)] flex-col items-center justify-center rounded-[8px] p-6 text-center [aspect-ratio:2/3]"
          style={{
            background: 'linear-gradient(160deg,#1B1442,#0E0B26)',
            boxShadow: frame,
          }}
        >
          <span
            className="font-eb text-[10px] uppercase text-gold"
            style={{ letterSpacing: '.34em' }}
          >
            कहानी Unfolded
          </span>
          <span className="mt-4 font-cormorant text-[22px] font-semibold leading-[1.2] text-goldlight">
            {title}
          </span>
          <span
            className="mt-5 h-px w-10"
            style={{ background: 'linear-gradient(90deg,transparent,#E7B23C,transparent)' }}
          />
        </div>
      )}
    </div>
  )
}

const primaryBtn =
  'font-eb text-[14px] no-underline font-medium rounded-full px-5 py-[11px] bg-saffron text-[#1A1020] transition-colors hover:bg-[#FF8B2E] [box-shadow:0_10px_30px_-10px_rgba(247,122,30,.7)]'
const ghostBtn =
  'font-eb text-[14px] no-underline rounded-full px-[22px] py-[11px] bg-transparent text-mutedgold border border-[rgba(201,192,168,.4)] transition-colors hover:border-gold hover:text-gold'

// THE EBOOKS — the published series, where the darkness finally turns to light.
export function Ebooks() {
  return (
    <section
      aria-label="The Ebooks"
      className="relative z-[1] px-[clamp(24px,6vw,96px)] py-[clamp(60px,8vw,110px)] text-center"
    >
      <Reveal>
        <div
          className="mb-[18px] font-eb text-[13px] uppercase text-gold"
          style={{ letterSpacing: '.4em' }}
        >
          The Ebooks &middot; <span style={{ letterSpacing: 'normal' }}>प्रकाश की शुरुआत</span>
        </div>
        <h2
          className="m-0 mb-2 font-cormorant text-[clamp(32px,5vw,58px)] font-medium text-parchment"
          style={{ textShadow: '0 0 40px rgba(231,178,60,.22)' }}
        >
          The published series
        </h2>
        <p className="mx-auto m-0 max-w-[46ch] font-cormorant text-[clamp(17px,2vw,22px)] italic text-mutedgold">
          Where the darkness finally turns to light &mdash; the witness sets down what he saw.
        </p>
      </Reveal>

      <div className="mx-auto mt-[clamp(48px,7vw,80px)] grid max-w-[1120px] gap-[clamp(24px,3vw,44px)] [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {/* Book 1 */}
        <Reveal className="flex flex-col items-center">
          <CoverPlaceholder title="Krishna Lied. Here’s Why." img={cover1} />
          <h3 className="mb-1.5 mt-[26px] font-cormorant text-[24px] font-semibold text-goldlight">
            Krishna Lied. Here&rsquo;s Why.
          </h3>
          <p className="m-0 mb-5 max-w-[30ch] font-eb text-[15px] leading-[1.6] text-mutedgold">
            The last witness who counted seven lies &mdash; and the dharma hidden in each one.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={goToWaitlist}
              className={`${primaryBtn} cursor-pointer border-none`}
            >
              Join the waitlist
            </button>
          </div>
        </Reveal>

        {/* Book 2 — coming soon */}
        <Reveal delay={0.12} className="flex flex-col items-center">
          <div className="relative">
            <CoverPlaceholder title="What Sanjay Never Told the King" />
            <span
              className="absolute left-1/2 top-3.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-3.5 py-[5px] font-eb text-[12px] uppercase text-cosmic"
              style={{ letterSpacing: '.24em' }}
            >
              Coming soon
            </span>
          </div>
          <h3 className="mb-1.5 mt-[26px] font-cormorant text-[24px] font-semibold text-goldlight">
            What Sanjay Never Told the King
          </h3>
          <p className="m-0 mb-5 max-w-[30ch] font-eb text-[15px] leading-[1.6] text-mutedgold">
            The truths a blind king could not bear &mdash; spoken now, to you.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <a href="#" className={ghostBtn}>Notify me</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
