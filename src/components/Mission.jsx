import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Reveal } from './Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import pillar1 from '../assets/pillar-1.webp'
import pillar2 from '../assets/pillar-2.webp'
import pillar3 from '../assets/pillar-3.webp'

const LAMPS = [
  {
    img: pillar1,
    alt: 'Krishna and Arjuna',
    flicker: '2.6s',
    href: 'https://instagram.com/KahaaniUnfolded',
    title: 'Win the battles within.',
    body: 'Krishna’s teachings, turned into a way to face — and overcome — every challenge life puts before you.',
    shloka: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
    source: '— Bhagavad Gita 2.47',
  },
  {
    img: pillar2,
    alt: 'A storyteller’s scene',
    flicker: '2.9s',
    href: 'https://www.youtube.com/@KahaaniUnfolded?sub_confirmation=1',
    title: 'Stories that walk with you.',
    body: 'Timeless tales from India’s history and dharma — retold so they don’t just inspire you, they help you in daily life.',
    shloka: 'पुराणं इतिहासं च',
    source: '— the old tellings, made new',
  },
  {
    img: pillar3,
    alt: 'A steady diya flame',
    flicker: '2.4s',
    href: 'https://kahaaniunfolded.medium.com/',
    title: 'A mind like a steady flame.',
    body: 'Grow mentally and psychologically stronger — a little more, every single day — until nothing outside can shake the light within.',
    shloka: 'यथा दीपो निवातस्थो नेङ्गते',
    source: '— Bhagavad Gita 6.19',
  },
]

function Lamp({ lamp, index }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const lit = reduced || inView
  // Stagger the ignitions so the lamps light one after another.
  const igniteDelay = reduced ? 0 : 0.24 * index

  // When the lamp carries a link, render the whole card as an anchor that
  // opens in a new tab; otherwise it's a plain panel.
  const linked = Boolean(lamp.href)
  const Card = linked ? motion.a : motion.div
  const linkProps = linked
    ? { href: lamp.href, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <Card
      {...linkProps}
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
      className={`relative block rounded-[22px] border px-[clamp(22px,2.4vw,32px)] pb-[42px] pt-[clamp(30px,3vw,44px)] no-underline transition-[transform,border-color] duration-500 ${
        linked ? 'cursor-pointer hover:-translate-y-1.5 hover:!border-[rgba(231,178,60,.5)]' : ''
      }`}
      style={{
        background: 'linear-gradient(180deg, rgba(30,21,64,.78), rgba(13,10,38,.9))',
        borderColor: 'rgba(231,178,60,.16)',
        boxShadow:
          '0 40px 80px -40px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,217,138,.07)',
      }}
    >
      <div className="relative mx-auto mb-[26px] h-[150px] w-[128px]">
        {/* Radial gold glow ring */}
        <div
          className="pointer-events-none absolute left-1/2 top-[-6px] h-[160px] w-[160px] -translate-x-1/2 rounded-full transition-opacity duration-[1300ms] ease-in-out"
          style={{
            background:
              'radial-gradient(circle, rgba(247,122,30,.5), rgba(231,178,60,.12) 45%, transparent 70%)',
            opacity: lit ? 1 : 0,
            transitionDelay: `${igniteDelay}s`,
          }}
        />
        {/* The flame */}
        <div
          className="absolute left-1/2 top-2 z-[2] ml-[-13px] h-[42px] w-[26px]"
          style={{
            borderRadius: '50% 50% 50% 50% / 62% 62% 38% 38%',
            background:
              'radial-gradient(ellipse at 50% 68%, #FFF3CF, #FFD98A 30%, #F47A1E 72%, rgba(247,122,30,0) 100%)',
            opacity: lit ? 1 : 0,
            transform: lit ? 'scale(1)' : 'scale(.4)',
            transition: 'opacity 1.4s ease, transform 1.4s ease',
            transitionDelay: `${igniteDelay}s`,
            animation: lit && !reduced ? `kflicker ${lamp.flicker} ease-in-out infinite` : 'none',
          }}
        />
        {/* The devotional image at the base */}
        <img
          src={lamp.img}
          alt={lamp.alt}
          className="absolute bottom-0 left-1/2 h-[104px] w-[104px] -translate-x-1/2 rounded-[14px] object-cover"
          style={{
            boxShadow: lit
              ? 'inset 0 0 0 1px rgba(231,178,60,.5), 0 0 36px rgba(247,122,30,.4)'
              : 'inset 0 0 0 1px rgba(231,178,60,.3)',
            transition: 'box-shadow 1.3s ease',
            transitionDelay: `${igniteDelay}s`,
          }}
        />
      </div>
      <h3 className="m-0 mb-3.5 font-cormorant text-[clamp(24px,2.4vw,30px)] font-semibold text-goldlight">
        {lamp.title}
      </h3>
      <p className="m-0 mb-5 font-eb text-[clamp(16px,1.5vw,18px)] leading-[1.7] text-parchment">
        {lamp.body}
      </p>
      <p className="m-0 font-tiro text-[16px] leading-[1.7] text-gold opacity-90">
        {lamp.shloka}
        <br />
        <span
          className="font-cormorant text-[13px] italic text-mutedgold"
          style={{ letterSpacing: '.04em' }}
        >
          {lamp.source}
        </span>
      </p>
    </Card>
  )
}

// THE MISSION — three lamps for the mind, lit one by one.
export function Mission() {
  return (
    <section
      aria-label="The Mission"
      className="relative z-[1] px-[clamp(24px,6vw,96px)] pb-[clamp(80px,11vw,150px)] pt-[clamp(60px,8vw,120px)] text-center"
    >
      <Reveal>
        <div
          className="mb-[18px] font-eb text-[13px] uppercase text-gold"
          style={{ letterSpacing: '.4em' }}
        >
          The Mission &middot; <span style={{ letterSpacing: 'normal' }}>तीन दीपक</span>
        </div>
        <h2
          className="mx-auto max-w-[26ch] font-cormorant text-[clamp(30px,4.6vw,54px)] font-medium leading-[1.1] text-parchment"
          style={{ textShadow: '0 0 40px rgba(231,178,60,.25)' }}
        >
          Three lamps for the mind, lit one by one
        </h2>
      </Reveal>

      <div className="mx-auto mt-[clamp(48px,7vw,86px)] grid max-w-[1180px] gap-[clamp(20px,2.4vw,30px)] [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
        {LAMPS.map((lamp, i) => (
          <Lamp key={lamp.title} lamp={lamp} index={i} />
        ))}
      </div>
    </section>
  )
}
