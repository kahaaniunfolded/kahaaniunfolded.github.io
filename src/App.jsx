import { ParticleField } from './components/ParticleField'
import { CursorGlow } from './components/CursorGlow'
import { Hero } from './components/Hero'
import { Narrator } from './components/Narrator'
import { Mission } from './components/Mission'
import { StoryUniverse } from './components/StoryUniverse'
import { Ebooks } from './components/Ebooks'
import { JoinJourney } from './components/JoinJourney'
import { Footer } from './components/Footer'
import { Divider } from './components/Divider'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useReducedMotion } from './hooks/useReducedMotion'

export default function App() {
  const reduced = useReducedMotion()
  useSmoothScroll(!reduced)

  return (
    <div
      className="relative w-full overflow-hidden font-eb leading-[1.6] text-parchment"
      style={{ background: 'var(--page-arc)' }}
    >
      {/* Page-wide ambient layers */}
      <ParticleField />
      <CursorGlow />

      {/* The journey, top to bottom: darkness into light */}
      <Hero />
      <Divider />
      <Narrator />
      <Divider />
      <Mission />
      <Divider />
      <StoryUniverse />
      <Divider />
      <Ebooks />
      {/* Entering the golden dawn — bronze ornament so it stays legible */}
      <Divider tone="bronze" />
      <JoinJourney />
      <Footer />
    </div>
  )
}
