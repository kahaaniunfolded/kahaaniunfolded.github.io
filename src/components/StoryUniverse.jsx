import { Reveal } from './Reveal'
import motifReels from '../assets/motif-reels.webp'
import motifYoutube from '../assets/motif-youtube.webp'
import motifMusic from '../assets/motif-music.webp'
import motifEbooks from '../assets/motif-ebooks.webp'

const TILES = [
  {
    img: motifReels,
    title: 'Reels & Shorts',
    body: 'A single truth, in sixty seconds.',
    href: 'https://instagram.com/KahaaniUnfolded',
  },
  {
    img: motifYoutube,
    title: 'YouTube Stories',
    body: 'The long tellings, in full cinematic depth.',
    href: 'https://www.youtube.com/@KahaaniUnfolded?sub_confirmation=1',
  },
  {
    img: motifMusic,
    title: 'Devotional Music',
    body: 'Bhajans and sound to still the restless mind.',
    href: 'https://www.youtube.com/@KahaaniUnfolded?sub_confirmation=1',
  },
  {
    img: motifEbooks,
    title: 'Books',
    body: 'The witness’s testimony, written to keep.',
    href: 'https://medium.com/@kahaaniunfolded',
  },
]

// THE STORY UNIVERSE — one voice, many forms.
export function StoryUniverse() {
  return (
    <section
      aria-label="The Story Universe"
      className="relative z-[1] px-[clamp(24px,6vw,96px)] py-[clamp(60px,8vw,110px)] text-center"
    >
      <Reveal>
        <div
          className="mb-[18px] font-eb text-[13px] uppercase text-gold"
          style={{ letterSpacing: '.4em' }}
        >
          The Story Universe
        </div>
        <h2
          className="m-0 font-cormorant text-[clamp(32px,5vw,58px)] font-medium text-parchment"
          style={{ textShadow: '0 0 40px rgba(231,178,60,.22)' }}
        >
          One voice, many forms
        </h2>
      </Reveal>

      <div className="mx-auto mt-[clamp(40px,6vw,72px)] grid max-w-[1180px] gap-[clamp(16px,1.8vw,24px)] [grid-template-columns:repeat(auto-fit,minmax(210px,1fr))]">
        {TILES.map((tile, i) => (
          <Reveal
            key={tile.title}
            as={tile.href ? 'a' : 'div'}
            {...(tile.href
              ? { href: tile.href, target: '_blank', rel: 'noopener noreferrer' }
              : {})}
            delay={i * 0.1}
            duration={1.1}
            className={`group block rounded-[18px] border px-6 pb-[30px] pt-[34px] text-center no-underline transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1.5 ${
              tile.href ? 'cursor-pointer hover:!border-[rgba(231,178,60,.5)]' : ''
            }`}
            style={{
              background: 'linear-gradient(180deg, rgba(26,18,58,.7), rgba(13,10,38,.85))',
              borderColor: 'rgba(231,178,60,.14)',
            }}
          >
            <img
              src={tile.img}
              alt=""
              aria-hidden="true"
              className="mx-auto mb-5 block h-[72px] w-[72px] rounded-full object-cover transition-shadow duration-500 group-hover:[box-shadow:inset_0_0_0_1px_rgba(231,178,60,.55),0_0_26px_rgba(247,122,30,.35)]"
              style={{ boxShadow: 'inset 0 0 0 1px rgba(231,178,60,.3)' }}
            />
            <h3 className="m-0 mb-2 font-cormorant text-[22px] font-semibold text-goldlight">
              {tile.title}
            </h3>
            <p className="m-0 font-eb text-[15px] leading-[1.6] text-mutedgold">{tile.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
