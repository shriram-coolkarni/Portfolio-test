import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line px-5 pt-10 sm:px-8">
      <p className="mx-auto max-w-7xl text-center text-xs text-muted">
        © 2026 {profile.name} · Built with Devlaude
      </p>
      <p
        aria-hidden
        className="pointer-events-none mt-6 select-none whitespace-nowrap text-center text-[18vw] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]"
        style={{ maskImage: 'linear-gradient(to bottom, black 30%, transparent 95%)' }}
      >
        {profile.handle}
      </p>
    </footer>
  )
}
