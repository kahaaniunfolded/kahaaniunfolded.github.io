import { useState } from 'react'
import { Reveal } from './Reveal'

// JOIN THE JOURNEY — the warm, luminous close. The page gradient peaks into
// golden dawn behind this section, so the type turns dark on light.
export function JoinJourney() {
  const [label, setLabel] = useState('Walk with us')

  const onSubscribe = (e) => {
    e.preventDefault()
    setLabel('राधे राधे 🪔')
  }

  return (
    <section
      aria-label="Join the Journey"
      className="relative z-[1] overflow-hidden px-[clamp(24px,6vw,96px)] pb-[clamp(70px,9vw,130px)] pt-[clamp(80px,11vw,170px)] text-center"
    >
      {/* Radiant golden bloom — the destination of the darkness-to-light arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[30%] h-[760px] w-[1100px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,217,138,.5), rgba(247,122,30,.22) 38%, transparent 68%)',
        }}
      />

      <Reveal duration={1.3} className="relative z-[1]">
        {/* Radiant lotus / Krishna's flute anchor (brand art drops in here) */}
        <div
          className="mx-auto mb-[34px] flex h-[min(180px,40vw)] w-[min(180px,40vw)] items-center justify-center rounded-full"
          style={{
            background: 'radial-gradient(circle at 50% 40%, #FFE9B8, #F47A1E 70%, #B26C22 100%)',
            boxShadow:
              'inset 0 0 0 1px rgba(122,71,32,.4), 0 0 80px rgba(255,217,138,.5)',
          }}
        >
          <span className="font-rozha text-[clamp(40px,9vw,64px)] text-[#2A1608]" aria-hidden="true">
            ॐ
          </span>
        </div>

        <div
          className="mb-4 font-eb text-[13px] uppercase text-[#7A4720]"
          style={{ letterSpacing: '.4em' }}
        >
          Join the Journey &middot; <span style={{ letterSpacing: 'normal' }}>इस यात्रा में शामिल हों</span>
        </div>
        <h2
          className="mx-auto mb-3.5 max-w-[24ch] font-cormorant text-[clamp(32px,4.8vw,56px)] font-semibold leading-[1.12] text-[#2A1608]"
          style={{ textShadow: '0 1px 0 rgba(255,247,220,.5)' }}
        >
          From darkness, into the light &mdash; together.
        </h2>
        <p className="mx-auto mb-10 max-w-[30ch] font-mukta text-[clamp(18px,2.1vw,24px)] text-[#5A3414]">
          हर सुबह एक नई कहानी, एक नई रोशनी।
        </p>

        <div className="mb-10 flex flex-wrap justify-center gap-3.5">
          <a
            href="https://instagram.com/KahaaniUnfolded"
            className="rounded-full bg-[#1C1430] px-7 py-3.5 font-eb text-[16px] text-goldlight no-underline transition-colors hover:bg-[#2A1E45] [box-shadow:0_16px_36px_-14px_rgba(28,20,48,.6)]"
          >
            Follow @KahaaniUnfolded
          </a>
          <a
            href="#"
            className="rounded-full bg-saffron px-7 py-3.5 font-eb text-[16px] font-medium text-[#1A1020] no-underline transition-colors hover:bg-[#FF8B2E] [box-shadow:0_16px_36px_-14px_rgba(247,122,30,.7)]"
          >
            Subscribe on YouTube
          </a>
        </div>

        <form
          onSubmit={onSubscribe}
          className="mx-auto flex max-w-[520px] flex-wrap items-center justify-center gap-2.5"
        >
          <label htmlFor="join-email" className="sr-only">
            Your email
          </label>
          <input
            id="join-email"
            type="email"
            required
            placeholder="Your email — receive a story each dawn"
            className="min-w-[240px] flex-1 rounded-full border border-[rgba(90,52,20,.4)] bg-[rgba(255,250,238,.55)] px-5 py-3.5 font-eb text-[16px] text-[#2A1608] outline-none placeholder:text-[#7A5230]"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full border-none bg-[#2A1608] px-[30px] py-3.5 font-cormorant text-[18px] font-semibold text-goldlight transition-colors hover:bg-[#3A2210] [box-shadow:0_16px_36px_-14px_rgba(42,22,8,.6)]"
          >
            {label}
          </button>
        </form>
      </Reveal>
    </section>
  )
}
