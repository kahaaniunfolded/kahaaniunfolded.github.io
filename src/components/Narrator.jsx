import { Reveal } from './Reveal'
import portrait from '../assets/narrator-portrait.webp'

// THE NARRATOR — Sanjay introduces himself, candle-lit and intimate.
export function Narrator() {
  return (
    <section
      id="narrator"
      aria-label="The Narrator"
      className="relative z-[1] px-[clamp(24px,6vw,96px)] py-[clamp(80px,11vw,160px)]"
    >
      <div className="mx-auto grid max-w-[1180px] items-center gap-[clamp(36px,6vw,80px)] [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        <Reveal duration={1.3} className="relative">
          {/* Lamplight halo behind the portrait — kept subtle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-6%]"
            style={{
              background:
                'radial-gradient(ellipse at 60% 38%, rgba(247,122,30,.18), rgba(231,178,60,.06) 42%, transparent 68%)',
              filter: 'blur(8px)',
            }}
          />
          <img
            src={portrait}
            alt="Sanjay — the ancient seer, lit by lamplight against the dark"
            className="relative block h-[clamp(440px,42vw,580px)] w-full rounded-[20px] object-cover"
            style={{
              objectPosition: 'center 22%',
              boxShadow:
                '0 24px 55px -38px rgba(0,0,0,.55), inset 0 0 0 1px rgba(231,178,60,.22)',
            }}
          />
        </Reveal>

        <Reveal delay={0.15} duration={1.3}>
          <div
            className="mb-5 font-eb text-[13px] uppercase text-gold"
            style={{ letterSpacing: '.4em' }}
          >
            The Narrator
          </div>
          <p className="m-0 mb-[22px] font-mukta text-[clamp(18px,2vw,23px)] font-light leading-[1.85] text-parchment">
            मैं संजय हूँ। मैंने वह युद्ध देखा जो आँखों से नहीं, दृष्टि से देखा जाता है। मैंने कृष्ण को
            रथ हाँकते देखा, और हर शब्द सुना जो उन्होंने अर्जुन से कहा। कलियुग में मैं लौटा हूँ — वही
            कहानियाँ लेकर, जो आज भी आपके भीतर के युद्ध जीतना सिखा सकती हैं।
          </p>
          <p className="m-0 mb-[26px] font-cormorant text-[clamp(18px,2vw,24px)] italic leading-[1.7] text-mutedgold">
            &ldquo;I am Sanjay. I witnessed the war that is seen not with the eyes but with sight. I
            watched Krishna hold the reins, and I heard every word he spoke to Arjuna. I have
            returned, carrying the same stories — the ones that can still teach you to win the wars
            within.&rdquo;
          </p>
          <div className="flex items-center gap-4">
            <span
              className="h-px w-[46px]"
              style={{ background: 'linear-gradient(90deg,#E7B23C,transparent)' }}
            />
            <span className="font-rozha text-[22px] text-gold">संजय</span>
            <span className="font-cormorant text-[18px] italic text-mutedgold">
              &mdash; the eternal witness
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
