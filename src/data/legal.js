import { analytics } from './site.js'
import { prijsGroepen, landNaam } from '../lib/verzending.js'

const euroNl = (n) => '€ ' + n.toFixed(2).replace('.', ',')
const lijstNl = (l) => l.length > 1 ? l.slice(0, -1).join(', ') + ' en ' + l[l.length - 1] : l[0]
/** "België: € 9,95 · Nederland en Luxemburg: € 10,95 · …" uit netlify/lib/verzending.json. */
export const tarievenTekst = (taal = 'nl') => prijsGroepen()
  .map((g) => {
    const namen = g.landen.map((l) => landNaam(l, taal))
    return taal === 'en'
      ? `${namen.length > 1 ? namen.slice(0, -1).join(', ') + ' and ' + namen[namen.length - 1] : namen[0]}: € ${g.prijs.toFixed(2)}`
      : `${lijstNl(namen)}: ${euroNl(g.prijs)}`
  })
  .join(' · ')

/* ============================================================
   JURIDISCHE PAGINA'S — Atelier Nomàd
   ------------------------------------------------------------
   ⚠️  VUL EERST `bedrijf` HIERONDER IN. Zolang een veld leeg is,
       toont de site op die plek zichtbaar "[vul in: …]" — dat is
       met opzet, zodat je het niet vergeet vóór je live gaat.

   ⚠️  Deze teksten zijn geschreven naar Belgisch recht (Boek VI
       Wetboek Economisch Recht) en de AVG/GDPR, en dekken de
       standaardsituatie van een webshop die aan consumenten
       verkoopt. Laat ze één keer nakijken door je boekhouder of
       een jurist voordat je echte betalingen aanzet — zeker als
       je ook buiten de EU gaat verkopen of zakelijk levert.

   Stripe controleert bij de activatie of deze pagina's bestaan
   en of ze vindbaar zijn vanaf de homepage.
   ============================================================ */

export const bedrijf = {
  handelsnaam: 'Atelier Nomàd',
  rechtsvorm: '',        // bv. 'Eenmanszaak' of 'BV'
  kbo: '1035.137.874',   // ondernemingsnummer
  btw: 'BE 1035.137.874',
  straat: '',            // straat en huisnummer
  postcode: '',          // postcode en gemeente
  gemeente: 'Antwerpen', // staat er zolang straat en postcode nog leeg zijn
  land: 'België',
  email: 'ateliernomad01@gmail.com',
  telefoon: '',          // optioneel; leeg = de regel verdwijnt
}

/* Toont de waarde, of een zichtbare herinnering als die nog leeg is. */
export const veld = (waarde, omschrijving) => waarde || `[vul in: ${omschrijving}]`

/* Zolang het adres nog niet ingevuld is, laten we die zin liever weg dan
   dat er "[vul in: ...]" op een live pagina staat. De onderneming blijft
   identificeerbaar via het KBO-nummer. Let op: een geografisch adres is
   wettelijk verplicht (Boek VI WER) — dit is een nette tussenstand, geen
   oplossing. Vul `straat` en `postcode` in en de zin komt vanzelf terug. */
export const heeftAdres = () => Boolean(bedrijf.straat && bedrijf.postcode)

const ADRES = () => `${bedrijf.straat}, ${bedrijf.postcode}, ${bedrijf.land}`

const ZETEL = () =>
  heeftAdres()
    ? `, met maatschappelijke zetel te ${ADRES()}`
    : bedrijf.gemeente ? `, gevestigd in ${bedrijf.gemeente}, ${bedrijf.land}` : ''

export const documenten = {
  voorwaarden: {
    eyebrow: 'Juridisch',
    titel: 'Algemene voorwaarden',
    // Kortere omschrijving voor Google (max. 160 tekens); de intro hieronder blijft op de pagina.
    seoDescription: 'De algemene voorwaarden van Atelier Nomàd: bestellen, prijzen, levering, 14 dagen bedenktijd, garantie en klachten. Kort en leesbaar.',
    intro:
      'Deze voorwaarden gelden voor elke bestelling die je bij Atelier Nomàd plaatst. Door te bestellen ga je ermee akkoord. We hebben ze zo kort en leesbaar gehouden als kan.',
    secties: [
      {
        h: '1. Wie wij zijn',
        p: [
          `${bedrijf.handelsnaam}${bedrijf.rechtsvorm ? `, ${bedrijf.rechtsvorm}` : ''}${ZETEL()}, ingeschreven in de Kruispuntbank van Ondernemingen.`,
          ...(heeftAdres()
            ? []
            : ['Onze vestigingsgegevens zijn opvraagbaar in de Kruispuntbank van Ondernemingen op ondernemingsnummer 1035.137.874, of bij ons per e-mail.']),
        ],
        lijst: [
          `Ondernemingsnummer: ${veld(bedrijf.kbo, 'KBO-nummer')}`,
          `Btw-nummer: ${veld(bedrijf.btw, 'btw-nummer')}`,
          `E-mail: ${bedrijf.email}`,
          // Een telefoonnummer is sinds de Omnibus-richtlijn (2022) niet meer
          // verplicht zolang e-mail en het contactformulier snel contact geven
          // en de klant er een bewijs van overhoudt. Vul je er toch een in,
          // dan verschijnt de regel vanzelf.
          ...(bedrijf.telefoon ? [`Telefoon: ${bedrijf.telefoon}`] : []),
        ],
      },
      {
        h: '2. Onze stukken',
        p: [
          'Elk stuk in de collectie is met de hand gemaakt en bestaat maar één keer. De foto op de productpagina toont het exemplaar dat je ontvangt.',
          'Omdat het om handwerk uit vintage textiel gaat, kunnen kleur, maatvoering en patroon licht afwijken van wat je op je scherm ziet. Die verschillen zijn eigen aan het product en gelden niet als gebrek.',
          'Poefs worden standaard ongevuld verstuurd, als hoes met rits; vullen doe je zelf (reken op ongeveer 100 liter per poef). Kies je op de productpagina voor gevuld, dan leveren we hem gevuld voor € 9 extra. Gevuld leveren kan alleen in België en Nederland.',
        ],
      },
      {
        h: '3. Prijzen',
        p: [
          'Alle prijzen staan in euro en zijn inclusief btw. Verzendkosten komen er bij het afrekenen bij en worden apart getoond voordat je betaalt.',
          'We mogen prijzen aanpassen, maar nooit nadat je bestelling bevestigd is.',
        ],
      },
      {
        h: '4. Je bestelling',
        p: [
          'De overeenkomst komt tot stand zodra je de bestelling afrondt en wij je bevestiging per e-mail sturen.',
          'Omdat elk stuk uniek is, kan het gebeuren dat een artikel net verkocht is. Kunnen we niet leveren, dan laten we dat zo snel mogelijk weten en betalen we volledig terug.',
        ],
      },
      {
        h: '5. Betalen',
        p: [
          'Betalingen verlopen via Stripe, een beveiligde betaaldienst. Je kaart- of bankgegevens komen nooit op onze servers terecht en wij zien ze niet.',
          'De bestelling wordt pas verwerkt nadat de betaling is bevestigd.',
        ],
      },
      {
        h: '6. Levering',
        p: [
          'We versturen binnen de EU. Verzendkosten en verwachte levertijd zie je op de pagina Verzending & retour.',
          'We leveren uiterlijk binnen 30 dagen na je bestelling. Lukt dat niet, dan mag je de bestelling annuleren en krijg je alles terug.',
          'Het risico gaat over op het moment dat jij of iemand die jij aanwijst het pakket in ontvangst neemt.',
        ],
      },
      {
        h: '7. Herroepingsrecht',
        p: [
          'Als consument heb je veertien kalenderdagen na ontvangst om zonder opgave van reden af te zien van je aankoop. Hoe je dat doet, staat op de pagina Verzending & retour.',
          'Het herroepingsrecht geldt niet voor stukken die op jouw uitdrukkelijke vraag op maat zijn gemaakt of aangepast.',
        ],
      },
      {
        h: '8. Garantie',
        p: [
          'Op alles wat we verkopen geldt de wettelijke garantie van twee jaar op conformiteitsgebreken. Slijtage door normaal gebruik en de natuurlijke veroudering van wol en hout vallen daar niet onder.',
          'Denk je dat er iets mis is? Mail ons met een foto, dan zoeken we een oplossing.',
        ],
      },
      {
        h: '9. Klachten en geschillen',
        p: [
          `Heb je een klacht, laat het ons eerst weten via ${bedrijf.email}. We reageren binnen zeven werkdagen.`,
          'Komen we er samen niet uit, dan kun je terecht bij de Consumentenombudsdienst (consumentenombudsdienst.be) of bij het Europese ODR-platform (ec.europa.eu/consumers/odr).',
          'Op deze overeenkomst is het Belgische recht van toepassing.',
        ],
      },
    ],
  },

  privacy: {
    eyebrow: 'Juridisch',
    titel: 'Privacybeleid',
    intro:
      'We vragen zo weinig mogelijk gegevens, gebruiken ze alleen waarvoor je ze geeft, en verkopen ze aan niemand. Hieronder staat precies wat we doen.',
    secties: [
      {
        h: 'Wie verwerkt je gegevens',
        p: [
          `${bedrijf.handelsnaam}${ZETEL()}, ondernemingsnummer ${veld(bedrijf.kbo, 'KBO-nummer')}, is verantwoordelijk voor de verwerking. Vragen? Mail ${bedrijf.email}.`,
        ],
      },
      {
        h: 'Wat we bijhouden, en waarom',
        lijst: [
          'Bestelling: naam, e-mailadres, lever- en factuuradres. Nodig om je bestelling te kunnen uitvoeren en om aan onze boekhoudplicht te voldoen.',
          'Contactformulier: naam, e-mailadres en je bericht. Alleen om je vraag te beantwoorden.',
          'Nieuwsbrief: je e-mailadres, en alleen als je je zelf inschrijft. Uitschrijven kan in elke mail.',
          'Betaalgegevens: die gaan rechtstreeks naar Stripe. Wij zien en bewaren je kaartnummer niet.',
        ],
      },
      {
        h: 'Op welke grond',
        p: [
          'Voor bestellingen: de uitvoering van de overeenkomst. Voor de nieuwsbrief: jouw toestemming. Voor de boekhouding: een wettelijke verplichting.',
        ],
      },
      {
        h: 'Met wie we ze delen',
        lijst: [
          'Stripe — betalingsverwerking.',
          'Onze vervoerder — om het pakket te bezorgen.',
          'Netlify — de hosting van deze website, de opslag van berichten uit het contactformulier en inschrijvingen op de nieuwsbrief, en een kopie van je bestelling voor onze bestelmelding.',
          'Google (Gmail) — voor het versturen van je bestelbevestiging.',
          ...(analytics.ga4Id ? ['Google (Analytics) — anonieme bezoekersstatistieken, alleen als je cookies accepteert.'] : []),
          'Onze boekhouder — voor de verplichte administratie.',
        ],
        p: ['Verder niemand. We verkopen geen gegevens en doen niet aan advertentieprofielen.'],
      },
      {
        h: 'Hoe lang',
        p: [
          'Bestel- en factuurgegevens houden we zeven jaar bij, zoals de wet voorschrijft. Berichten uit het contactformulier gooien we na twee jaar weg. Uit de nieuwsbrief verdwijn je meteen bij uitschrijving.',
        ],
      },
      {
        h: 'Je rechten',
        p: [
          'Je mag opvragen welke gegevens we van je hebben, ze laten verbeteren of laten wissen, en bezwaar maken tegen de verwerking. Eén mail volstaat en we reageren binnen dertig dagen.',
          'Ben je niet tevreden over hoe we ermee omgaan, dan kun je klacht indienen bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be).',
        ],
      },
      {
        h: 'Cookies',
        p: [
          analytics.ga4Id
            ? 'We gebruiken Google Analytics om te zien hoe bezoekers de site gebruiken (welke pagina\'s, van waar ze komen), zodat we de site kunnen verbeteren. Dat gebeurt alleen als je in de cookiebanner op "Accepteren" klikt; je IP-adres wordt daarbij niet bewaard, de gegevens worden maximaal 14 maanden bijgehouden en we gebruiken ze niet voor advertenties. Weiger je, dan wordt er niets gemeten. Je keuze aanpassen kan altijd via "Cookie-instellingen" onderaan elke pagina.'
            : 'Deze site zet geen trackingcookies en gebruikt geen advertentienetwerken.',
          'Je winkelwagen en je cookiekeuze worden lokaal in je eigen browser bewaard, zodat ze er nog zijn als je terugkomt. Die gegevens verlaten je toestel niet.',
        ],
      },
    ],
  },

  verzending: {
    eyebrow: 'Praktisch',
    titel: 'Verzending & retour',
    intro:
      'Hoe je bestelling bij je komt, en wat je kunt doen als het toch niet is wat je zocht.',
    secties: [
      {
        h: 'Verzendkosten',
        p: [
          'We versturen met DPD, levering aan huis. De verzendkosten hangen af van het land en gelden per bestelling, ongeacht hoeveel stukken je bestelt:',
          tarievenTekst('nl') + '.',
          'Kies je land in het winkelmandje: daar zie je meteen de verzendkosten en het totaal. Bij het afrekenen ligt dat land vast. Zit er een gevulde poef in je bestelling, dan kost de verzending naar Nederland € 13,95 (België blijft € 9,95).',
          'In de provincie Antwerpen (postcodes 2000–2999) leveren we gratis. Kies bij het afrekenen "Gratis levering — alleen provincie Antwerpen". Ligt je adres buiten de provincie, dan nemen we contact met je op.',
        ],
      },
      {
        h: 'Waar we leveren',
        p: [
          'België, Nederland, Luxemburg, Duitsland, Frankrijk, Oostenrijk, Spanje, Italië, Portugal, Denemarken, Zweden, Finland, Ierland en Hongarije.',
          'Woon je daarbuiten? Mail ons, dan bekijken we wat mogelijk is.',
        ],
      },
      {
        h: 'Levertijd',
        p: [
          'Alles ligt op voorraad, dus we versturen binnen twee tot vier werkdagen. Je krijgt een track & trace zodra het pakket onderweg is.',
          'Poefs gaan standaard ongevuld de deur uit. Dat scheelt fors in volume, dus ook binnen Europa gaat het snel. Gevuld kan ook, voor € 9 extra, maar alleen bij levering in België of Nederland; naar Nederland kost de verzending dan € 13,95.',
        ],
      },
      {
        h: 'Retour binnen 14 dagen',
        p: [
          'Je hebt veertien kalenderdagen na ontvangst om te laten weten dat je afziet van je aankoop. Daarna heb je nog eens veertien dagen om het stuk terug te sturen.',
          `Stuur een mail naar ${bedrijf.email} met je bestelnummer. Je hoeft geen reden op te geven. Wij sturen je de retourinstructies.`,
        ],
      },
      {
        h: 'In welke staat',
        p: [
          'Het stuk moet ongebruikt zijn en in de originele verpakking. Uitpakken en bekijken mag natuurlijk — net zoals in een winkel. Is het duidelijk gebruikt of beschadigd geraakt, dan mogen we de waardevermindering verrekenen.',
        ],
      },
      {
        h: 'Kosten en terugbetaling',
        p: [
          'De kosten van het terugsturen zijn voor jou. Wij betalen het aankoopbedrag en de oorspronkelijke standaard verzendkosten terug binnen veertien dagen nadat je retour bij ons is, via hetzelfde betaalmiddel als waarmee je betaalde.',
        ],
      },
      {
        h: 'Beschadigd aangekomen',
        p: [
          'Meld het binnen zeven dagen met een foto van het stuk en van de verpakking. Dan sturen we een vervangend stuk als dat er is, of betalen we volledig terug — retourkosten voor onze rekening.',
        ],
      },
    ],
  },
}
