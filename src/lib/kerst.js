/* ============================================================
   KERSTSFEER — van 1 december tot en met Driekoningen (6 januari),
   Belgische tijd. Daarbuiten verdwijnt alles vanzelf: niets om op
   te ruimen. Alleen gebruiken na het hydrateren (useGehydrateerd),
   want de datum hoort niet in de vooraf gerenderde HTML.
   ============================================================ */
export const kerstTijd = (nu = new Date()) => {
  const [, m, d] = nu.toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' }).split('-').map(Number)
  return m === 12 || (m === 1 && d <= 6)
}
