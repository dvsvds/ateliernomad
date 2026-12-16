import { Fragment, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Link } from '../components/TaalLink.jsx'
import useReveal from '../hooks/useReveal.js'
import useSeo, { SITE_URL } from '../hooks/useSeo.js'
import useGehydrateerd from '../hooks/useGehydrateerd.js'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories, collectie, formatPrice } from '../data/products.js'
import { shop } from '../data/site.js'
import { useTaal } from '../i18n.js'
import { categorieLabel, collectieVoor } from '../data/vertaal.js'
import { actie, actieLoopt, totDatum } from '../lib/actie.js'

/* Een productsoort zonder stukken (bv. interieur zolang alles uitverkocht is)
   krijgt geen filterknop — anders klikt een bezoeker op een lege shop. */
const chips = categories.filter(
  (c) => c.as !== 'type' || c.id === 'all' || products.some((p) => p.type === c.id)
)

/* Poefs en kussens hebben elk een eigen landingspagina (/poefs, /kussens),
   zodat ze in Google kunnen ranken op "marokkaanse poef" en "marokkaanse
   kussens". De rest van de filters blijft een parameter op /shop. */
export const SOORT_PAD = { all: '/shop', poufs: '/poefs', kussens: '/kussens' }

const aantal = (type) => products.filter((p) => p.type === type).length

const PAGINA = {
  all: {
    seo: {
      title: 'Shop Marokkaanse poefs & Berber kussens',
      description: `Unieke Marokkaanse poefs, geknoopt uit vintage Berberkleden, en handgeweven wollen Berber kussens. ${products.length} stukken, elk maar één keer. Verzending in België en de EU.`,
    },
    eyebrow: `Collectie ${collectie.nummer}`,
    titel: collectie.naam,
  },
  poufs: {
    seo: {
      title: 'Marokkaanse poef kopen · Berber poefs',
      description: `${aantal('poufs')} Marokkaanse poefs, met de hand geknoopt uit vintage Berberkleden, boucherouite en kelim. Elk stuk is uniek. Vanaf € 120, verzending in de EU.`,
    },
    eyebrow: 'Poefs',
    titel: 'Marokkaanse Berber poefs',
    gids: { to: '/berber-poef', tekst: 'Wol, boucherouite of kelim: wat is het verschil?' },
    intro: `Een Berber poef is een vloerpoef die met de hand geknoopt is uit een vintage Marokkaans Berberkleed. Hier vind je er ${aantal('poufs')}, gemaakt van oude Berberwol, boucherouite of kelim. Omdat elk kleed anders is, bestaat elke poef maar één keer: wat je op de foto ziet, is precies wat je ontvangt. We versturen ze standaard ongevuld, als hoes met rits, zodat je hem zelf zo stevig vult als je wil — of je kiest gevuld, voor € 9 extra (levering in België en Nederland).`,
  },
  kussens: {
    seo: {
      title: 'Marokkaanse kussens · Berber kussens',
      description: `${aantal('kussens')} handgeweven Marokkaanse kussens van Berberwol uit de Atlas: hoogpolig, met franjes of geborduurde motieven. Elk kussen is uniek. Verzending in de EU.`,
    },
    eyebrow: 'Kussens',
    titel: 'Marokkaanse Berber kussens',
    intro: `${aantal('kussens')} handgeweven kussens van schapenwol, gemaakt op smalle weefgetouwen in de Atlas. Ongeverfde wol, geverfde banen, franjes en geborduurde tekens: geen twee zijn gelijk, en elk kussen bestaat maar één keer.`,
  },
}

const PAGINA_EN = {
  all: {
    seo: {
      title: 'Shop Moroccan poufs & Berber cushions',
      description: `Unique Moroccan poufs, hand-knotted from vintage Berber rugs, and hand-woven wool Berber cushions. ${products.length} pieces, each one of a kind. Shipping across the EU.`,
    },
    eyebrow: `Collection ${collectie.nummer}`,
    titel: collectieVoor('en').naam,
    intro: `${products.length} pieces, selected in Morocco all in one go: ${aantal('poufs')} vintage Moroccan poufs and ${aantal('kussens')} hand-woven Berber cushions. All made by hand and every piece unique — what you see in the photo is exactly what you receive. Once it’s gone, it won’t be back.`,
  },
  poufs: {
    seo: {
      title: 'Moroccan poufs · vintage Berber poufs',
      description: `${aantal('poufs')} Moroccan poufs, hand-knotted from vintage Berber rugs, boucherouite and kilim. Every piece is one of a kind. From € 120, shipping across the EU.`,
    },
    eyebrow: 'Poufs',
    titel: 'Moroccan Berber poufs',
    gids: { to: '/berber-poef', tekst: 'Wool, boucherouite or kilim: what’s the difference?' },
    intro: `${aantal('poufs')} vintage poufs, each hand-knotted from an old Berber rug, boucherouite or kilim from Morocco. Because every rug is different, every pouf exists only once: what you see in the photo is exactly what you receive. We ship them unfilled by default, as a cover with a zip, so you can fill it as firmly as you like — or choose filled, for € 9 extra (delivery in Belgium and the Netherlands).`,
  },
  kussens: {
    seo: {
      title: 'Moroccan cushions · Berber cushions',
      description: `${aantal('kussens')} hand-woven Moroccan cushions in Berber wool from the Atlas: high-pile, fringed or embroidered. Every cushion is one of a kind. Shipping across the EU.`,
    },
    eyebrow: 'Cushions',
    titel: 'Moroccan Berber cushions',
    intro: `${aantal('kussens')} hand-woven cushions in sheep’s wool, made on narrow looms in the Atlas. Undyed wool, dyed bands, fringes and embroidered symbols: no two are alike, and every cushion exists only once.`,
  },
}

/* Poefs: wat een koper wil weten vóór hij koopt, op de landingspagina zelf
   (afmeting, vulling, prijs, levering, retour). Alles uit products.js en
   site.js, zodat het nooit van de rest van de site afwijkt. */
const poefs = products.filter((p) => p.type === 'poufs')
const poefPrijs = { min: Math.min(...poefs.map((p) => p.price)), max: Math.max(...poefs.map((p) => p.price)) }
const poefMaat = poefs[0]?.afmeting
const kussens = products.filter((p) => p.type === 'kussens')
const kussenPrijs = { min: Math.min(...kussens.map((p) => p.price)), max: Math.max(...kussens.map((p) => p.price)) }
const kussenMaat = kussens[0]?.afmeting
const prijsBereik = ({ min, max }) => (min === max ? formatPrice(min) : `${formatPrice(min)}–${formatPrice(max)}`)

/* Kussens: dezelfde aanpak, zodat /kussens zelf antwoord geeft op
   "berber kussen" in plaats van een losse productpagina. */
function kussenFaq(en) {
  const verz = formatPrice(shop.shippingCost)
  return en ? [
    { q: 'How big is a Berber cushion?', a: `Our cushions measure ${kussenMaat}. Each one is woven separately, so the pattern differs from cushion to cushion.` },
    { q: 'How much does a Berber cushion cost?', a: `${prijsBereik(kussenPrijs)} including VAT.` },
    { q: 'What are they made of?', a: 'Wool, hand-woven in Morocco — most of them sheep’s wool from the Middle and High Atlas, woven on narrow looms: some high-pile and undyed, others with dyed bands, fringes or embroidered symbols. Every product page lists the exact material.' },
    { q: 'How do I care for a wool cushion?', a: 'Air it and beat it out now and then. Dab a stain locally with a damp cloth — don’t rub, and don’t put it in the washing machine.' },
    { q: 'How fast is delivery, and can I return it?', a: `We ship within 2–4 working days from ${verz} per order (depending on the country); delivery in the province of Antwerp is free. You have ${shop.returnDays} days to return it.` },
  ] : [
    { q: 'Hoe groot is een Berber kussen?', a: `Onze kussens meten ${kussenMaat}. Elk kussen is apart geweven, dus het patroon verschilt van kussen tot kussen.` },
    { q: 'Wat kost een Berber kussen?', a: `${prijsBereik(kussenPrijs)} inclusief btw.` },
    { q: 'Waarvan zijn ze gemaakt?', a: 'Van wol, met de hand geweven in Marokko — de meeste van schapenwol uit de Midden- en Hoge Atlas, op smalle weefgetouwen: hoogpolig en ongeverfd, of met geverfde banen, franjes of geborduurde tekens. Op elke productpagina staat het exacte materiaal.' },
    { q: 'Hoe onderhoud je een wollen kussen?', a: 'Geregeld luchten en uitkloppen. Een vlek dep je plaatselijk met een vochtige doek — niet wrijven, en niet in de wasmachine.' },
    { q: 'Hoe snel is het in huis, en kan ik het terugsturen?', a: `We versturen binnen 2–4 werkdagen, vanaf ${verz} per bestelling (afhankelijk van het land); in de provincie Antwerpen leveren we gratis. Je hebt ${shop.returnDays} dagen bedenktijd.` },
  ]
}

function poefFaq(en) {
  const prijs = `${formatPrice(poefPrijs.min)}–${formatPrice(poefPrijs.max)}`
  const vul = formatPrice(shop.vulPrijs)
  const verz = formatPrice(shop.shippingCost)
  return en ? [
    { q: 'How big is a Moroccan pouf?', a: `Our poufs measure ${poefMaat}. Every pouf is made from a different rug, so the pattern differs, but the size is the same.` },
    { q: 'Is the pouf delivered filled?', a: `By default you receive it unfilled, as a cover with a zip; you fill it with about 100 litres of filling. Prefer it filled? Choose "Filled" on the product page for ${vul} extra — for delivery in Belgium and the Netherlands only.` },
    { q: 'How much does a Berber pouf cost?', a: `Between ${prijs} including VAT, depending on the rug it was made from. Filled costs ${vul} extra.` },
    { q: 'How fast is delivery, and can I return it?', a: `We ship within 2–4 working days from ${verz} per order (depending on the country); delivery in the province of Antwerp is free. You have ${shop.returnDays} days to return it.` },
    { q: 'Is every pouf really one of a kind?', a: 'Yes. Each pouf is hand-knotted from a single vintage Berber rug, boucherouite or kilim. What you see in the photo is exactly the pouf you receive, and once it is sold it will not come back.' },
  ] : [
    { q: 'Hoe groot is een Marokkaanse poef?', a: `Onze poefs meten ${poefMaat}. Elke poef is van een ander kleed gemaakt, dus het patroon verschilt, maar de maat is dezelfde.` },
    { q: 'Wordt de poef gevuld geleverd?', a: `Standaard krijg je hem ongevuld, als hoes met rits; je vult hem zelf met ongeveer 100 liter vulling. Liever gevuld? Kies op de productpagina "Gevuld", voor ${vul} extra — alleen bij levering in België en Nederland.` },
    { q: 'Wat kost een Berber poef?', a: `Tussen ${prijs} inclusief btw, afhankelijk van het kleed waar hij van gemaakt is. Gevuld kost ${vul} extra.` },
    { q: 'Hoe snel is hij in huis, en kan ik hem terugsturen?', a: `We versturen binnen 2–4 werkdagen, vanaf ${verz} per bestelling (afhankelijk van het land); in de provincie Antwerpen leveren we gratis. Je hebt ${shop.returnDays} dagen bedenktijd.` },
    { q: 'Is elke poef echt uniek?', a: 'Ja. Elke poef is met de hand geknoopt uit één vintage Berberkleed, boucherouite of kelim. Wat je op de foto ziet, is precies de poef die je ontvangt, en is hij verkocht, dan komt hij niet terug.' },
  ]
}

export default function Shop({ soort }) {
  const { taal, en, t, lp } = useTaal()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  /* De URL is de bron van waarheid — zo werkt een link naar
     /shop?cat=poufs ook als je al op de shoppagina staat. */
  // De vooraf gerenderde HTML toont de hele collectie; de filter uit de
  // URL komt er pas na het overnemen door React bij.
  const gehydrateerd = useGehydrateerd()
  const gevraagd = soort || (gehydrateerd ? params.get('cat') : null)
  // Een oude of verzonnen link (?cat=interieur, ?cat=foo) toont anders een lege shop.
  const active = categories.some((c) => c.id === gevraagd) ? gevraagd : 'all'
  useReveal([active])
  const pagina = (en ? PAGINA_EN : PAGINA)[soort || 'all']
  // Landingspagina's: de stukken als lijst voor Google (CollectionPage + ItemList).
  const lijst = soort ? products.filter((p) => p.type === soort) : []
  const faq = soort === 'poufs' ? poefFaq(en) : soort === 'kussens' ? kussenFaq(en) : null
  useSeo(soort ? {
    ...pagina.seo,
    jsonLd: [...(faq ? [{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }] : []), {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: pagina.titel,
      url: SITE_URL + lp(SOORT_PAD[soort]),
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: lijst.length,
        itemListElement: lijst.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + lp(`/product/${p.slug}`) })),
      },
    }],
  } : pagina.seo)

  /* Twee filterassen door één chiprij: 'poufs'/'kussens'/'interieur' filtert op
     productsoort, de kleurchips op kleurfamilie. Welke van de twee een
     chip is, staat in `as` — zo blijft dit één simpele vergelijking. */
  const filtered = useMemo(() => {
    if (active === 'all') return products
    const veld = categories.find((c) => c.id === active)?.as === 'type' ? 'type' : 'category'
    return products.filter((p) => p[veld] === active)
  }, [active])

  // `behoudScroll`: van /shop naar /poefs wisselen is een filterklik, geen
  // nieuwe pagina — dan niet naar boven springen (zie ScrollToTop in App).
  const choose = (id) =>
    navigate(lp(SOORT_PAD[id] || `/shop?cat=${id}`), { state: { behoudScroll: true } })

  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow reveal">{pagina.eyebrow}</span>
        <h1 className="display reveal" data-delay="1">{pagina.titel}</h1>
        <p className="lead measure reveal" data-delay="2">
          {pagina.intro || <>
            {products.length} stukken, in één keer geselecteerd in Marokko: {aantal('poufs')} vintage
            Marokkaanse poefs en {aantal('kussens')} handgeweven Berber kussens.
            Alles met de hand gemaakt en elk stuk uniek — wat je op de foto ziet, is precies
            wat je ontvangt. Is het weg, dan komt het niet terug.
          </>}
        </p>
        {/* Actie: pas na het hydrateren, want de datum hoort niet in de vooraf gerenderde HTML. */}
        {gehydrateerd && actieLoopt() && (
          <p className="notice drawer__actie">
            <strong>{actie.naam}:</strong> {t(`${actie.procent}% korting op alle poefs en kussens met code ${actie.code}, t/m ${totDatum('nl')}.`, `${actie.procent}% off all poufs and cushions with code ${actie.code}, until ${totDatum('en')}.`)}
          </p>
        )}
        {/* Cadeaugids: tot na de feestdagen (backlog: begin januari weghalen). */}
        <p className="reveal" data-delay="3">
          <Link to="/kerstcadeau" className="link-underline">{t('Op zoek naar een origineel kerstcadeau?', 'Looking for a unique Christmas gift?')}</Link>
        </p>
        {pagina.gids && (
          <p className="reveal" data-delay="3">
            <Link to={pagina.gids.to} className="link-underline">{pagina.gids.tekst}</Link>
          </p>
        )}
        {soort === 'poufs' && (
          <ul className="kort reveal" data-delay="3">
            <li><b>{t('Afmeting', 'Size')}</b>{poefMaat}</li>
            <li><b>{t('Prijs', 'Price')}</b>{formatPrice(poefPrijs.min)}–{formatPrice(poefPrijs.max)}</li>
            <li><b>{t('Vulling', 'Filling')}</b>{t(`Ongevuld, of gevuld + ${formatPrice(shop.vulPrijs)} (BE/NL)`, `Unfilled, or filled + ${formatPrice(shop.vulPrijs)} (BE/NL)`)}</li>
            <li><b>{t('Levering', 'Delivery')}</b>{t(`Vanaf ${formatPrice(shop.shippingCost)} · gratis in prov. Antwerpen`, `From ${formatPrice(shop.shippingCost)} · free in Antwerp province`)}</li>
            <li><b>{t('Retour', 'Returns')}</b>{t(`${shop.returnDays} dagen bedenktijd`, `${shop.returnDays} days`)}</li>
          </ul>
        )}
        {soort === 'kussens' && (
          <ul className="kort reveal" data-delay="3">
            <li><b>{t('Afmeting', 'Size')}</b>{kussenMaat}</li>
            <li><b>{t('Prijs', 'Price')}</b>{prijsBereik(kussenPrijs)}</li>
            <li><b>{t('Materiaal', 'Material')}</b>{t('Handgeweven wol', 'Hand-woven wool')}</li>
            <li><b>{t('Levering', 'Delivery')}</b>{t(`Vanaf ${formatPrice(shop.shippingCost)} · gratis in prov. Antwerpen`, `From ${formatPrice(shop.shippingCost)} · free in Antwerp province`)}</li>
            <li><b>{t('Retour', 'Returns')}</b>{t(`${shop.returnDays} dagen bedenktijd`, `${shop.returnDays} days`)}</li>
          </ul>
        )}
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="filters reveal">
            {chips.map((c, i) => (
              <Fragment key={c.id}>
                {/* streepje tussen de soort- en de kleurchips */}
                {i > 0 && chips[i - 1].as !== c.as && <span className="filters__split" aria-hidden="true" />}
                <button
                  className={`chip ${active === c.id ? 'active' : ''}`}
                  onClick={() => choose(c.id)}
                >
                  {categorieLabel(c, taal)}
                </button>
              </Fragment>
            ))}
          </div>

          <p className="filters__count reveal" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? t('stuk', 'piece') : t('stuks', 'pieces')}
            {active !== 'all' && ` ${t('van', 'of')} ${products.length}`}
          </p>

          <div className="product-grid">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} delay={(i % 3) + 1} />
            ))}
          </div>

          {filtered.length === 0 && <p className="notice">{t('Geen producten in deze categorie.', 'No products in this category.')}</p>}
        </div>
      </section>

      {faq && (
        <section className="section section--alt">
          <div className="container" style={{ maxWidth: 820 }}>
            <h2 className="h2 reveal" style={{ marginBottom: '2rem' }}>{soort === 'kussens' ? t('Veelgestelde vragen over Berber kussens', 'Questions about Berber cushions') : t('Veelgestelde vragen over Berber poefs', 'Questions about Berber poufs')}</h2>
            {faq.map((f, i) => (
              <div className="legal-block reveal" key={f.q} data-delay={(i % 3) + 1}>
                <h3 className="h3">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
            {soort === 'poufs' && <p className="reveal">
              <Link to="/poef-vullen" className="link-underline">{t('Hoe vul je een poef? Lees de gids', 'How to fill a pouf: read the guide')}</Link>
              {' · '}
              <Link to="/poefvulling-berekenen" className="link-underline">{t('Poefvulling berekenen', 'Pouf filling calculator')}</Link>
            </p>}
          </div>
        </section>
      )}
    </>
  )
}
