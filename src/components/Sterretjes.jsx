/* Zacht dwarrelende gouden sterretjes voor de kerstperiode. Puur decor:
   aria-hidden, niet klikbaar, en weg bij "minder beweging". Vaste
   posities (geen Math.random), zodat elke bezoeker hetzelfde ziet. */
const STERREN = Array.from({ length: 34 }, (_, i) => ({
  links: (i * 37 + 11) % 100,
  grootte: 10 + ((i * 7) % 5) * 3,
  kleur: i % 4 === 0 ? 'var(--terracotta)' : 'var(--gold)',
  duur: 14 + ((i * 5) % 9),
  wacht: -((i * 3.7) % 20),
  drift: ((i % 5) - 2) * 14,
}))

export default function Sterretjes() {
  return (
    <div className="sterretjes" aria-hidden>
      {STERREN.map((s, i) => (
        <span
          key={i}
          style={{
            left: `${s.links}%`,
            fontSize: `${s.grootte}px`,
            color: s.kleur,
            animationDuration: `${s.duur}s`,
            animationDelay: `${s.wacht}s`,
            '--drift': `${s.drift}px`,
          }}
        >
          &#10022;
        </span>
      ))}
    </div>
  )
}
