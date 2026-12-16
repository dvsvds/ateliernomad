import tarief from '../../netlify/lib/verzending.json'

/* ============================================================
   VERZENDKOSTEN PER LAND — netlify/lib/verzending.json
   ------------------------------------------------------------
   Eén lijst voor de site én de betaalfunctie. De server rekent zelf
   opnieuw; wat hier staat is voor de weergave.
   ============================================================ */

/** Alle landen waar we naartoe verzenden, in de volgorde van de lijst. */
export const landen = Object.keys(tarief.standaard)
/** Landen waar een gevulde poef naartoe kan. */
export const vulLanden = Object.keys(tarief.gevuld)

/** Verzendkosten in euro voor een land; null als we er niet naartoe verzenden. */
export function verzendkosten(land, gevuld = false) {
  const lijst = gevuld ? tarief.gevuld : tarief.standaard
  return lijst[land] == null ? null : lijst[land] / 100
}

/** Laagste prijs (voor "vanaf"-teksten). */
export const vanaf = Math.min(...Object.values(tarief.standaard)) / 100

/** Landnaam in de taal van de pagina, bv. "Duitsland" / "Germany". */
export function landNaam(land, taal = 'nl') {
  try { return new Intl.DisplayNames([taal === 'en' ? 'en' : 'nl'], { type: 'region' }).of(land) } catch { return land }
}

/** Per prijs gegroepeerd, oplopend: [{ prijs, landen: ['NL','LU'] }, …]. */
export function prijsGroepen() {
  const groepen = new Map()
  for (const land of landen) {
    const p = tarief.standaard[land]
    if (!groepen.has(p)) groepen.set(p, [])
    groepen.get(p).push(land)
  }
  return [...groepen].sort((a, b) => a[0] - b[0]).map(([p, l]) => ({ prijs: p / 100, landen: l }))
}
