/* ============================================================
   GUIDES (English) — Atelier Nomàd
   ------------------------------------------------------------
   English versions of ../gidsen.js. Same shape, plus `nl`: the
   slug of the Dutch original (for hreflang / language switch).
   Each guide gets its own page at /en/<slug>.
   ============================================================ */

export const gidsenEn = [
  {
    slug: 'how-to-fill-a-pouf',
    nl: 'poef-vullen',
    eyebrow: 'Guide',
    titel: 'Filling your pouf',
    seoTitel: 'How to fill a pouf: a step-by-step guide',
    description: 'Filling your Moroccan pouf yourself? How much filling you need (about 100 litres), which filling works best and how to get it firm and full.',
    intro: 'Our Moroccan poufs arrive unfilled by default, as a cover with a zip (prefer it filled? That’s € 9 extra, in Belgium and the Netherlands). Filling one yourself takes about fifteen minutes — here is how to get it firm, sturdy and nicely in shape.',
    secties: [
      {
        h: 'Why we ship our poufs unfilled',
        p: ['A filled pouf is mostly air: big, light and expensive to ship. As a cover it fits in a small parcel, so shipping costs stay low and it reaches you faster. On top of that, you decide how firm it becomes — and you give things already lying around your home a second life.'],
      },
      {
        h: 'How much filling do you need?',
        p: ['Allow for about 100 litres per pouf. That is more than you might think: better to overfill than underfill. A firmly filled pouf keeps its shape, is sturdier to sit on and the wool pulls neatly taut over the edge.'],
        link: { to: '/en/pouf-filling-calculator', tekst: 'Work out how much filling your pouf needs' },
      },
      {
        h: 'Which filling should you choose?',
        lijst: [
          'Fabric scraps and old clothes — free and heavy, so the pouf stands firmly. Ideal as a base at the bottom.',
          'Old pillows, duvets or throws — fill a lot of volume quickly and stay soft.',
          'Foam chips (polyether flakes) — springy and firm, and they hold their shape well. The most common pouf filling; sold by the bag at upholstery and foam shops.',
          'Fibrefill (hollow polyester fibre) — soft and light, but it compresses faster than foam chips. Nice as a top layer, less suited as the only filling.',
          'Polystyrene beads (EPS beads) — very light and mouldable, like in a beanbag. Put them in an inner bag first, or you will never get them out of the wool again.',
          'A made-to-measure insert (60 × 60 × 20 cm) — a ready-made inner cushion, usually filled with foam chips. The neatest option, but also the most expensive.',
          'A combination — for example fabric at the bottom for weight, and a softer layer on top to sit on.',
        ],
      },
      {
        h: 'What is the firmest filling for a pouf?',
        p: ['Fabric and foam chips make the firmest pouf: fabric is heavy and hardly settles, foam chips spring back. Fibrefill, old pillows and polystyrene beads are softer and give more when you sit on them. If your pouf will double as a stool or side table, choose fabric or foam chips, and fill it tightly.'],
      },
      {
        h: 'Where to buy pouf filling',
        p: ['Foam chips and fibrefill are sold by the bag at foam and upholstery shops, in store or online; polystyrene beads are also sold at craft and beanbag shops. When ordering, look at the litres per bag rather than the weight: one 60 × 60 × 20 cm pouf takes about 100 litres. The calculator works out how many bags that is.'],
        link: { to: '/en/pouf-filling-calculator', tekst: 'Pouf filling calculator' },
      },
      {
        h: 'How to fill your pouf, step by step',
        lijst: [
          'Turn the pouf upside down and open the zip all the way.',
          'Put the filling into one or more sturdy bags or old pillowcases first. That keeps everything neatly in place, and you can easily empty the cover later to air it.',
          'Push the filling well into the corners and along the edges first, then work towards the middle.',
          'Keep filling until the pouf is really firm — the zip should close with a bit of effort.',
          'Close the zip, stand the pouf upright and pat it into shape with your hands.',
        ],
      },
      {
        h: 'Topping up after a few weeks',
        p: ['Every filling settles a little in the first few weeks. If your pouf feels softer or loses its shape, open the zip and add some more. After that it will stay firm for a long time.'],
      },
      {
        h: 'Caring for your pouf',
        p: ['The wool of a Berber pouf needs very little: airing it and beating out the dust regularly is enough. Dab a stain locally with a damp cloth — do not rub, and do not put the cover in the washing machine. If you put the filling in bags, you can empty it in a few minutes and let the cover air outside.'],
      },
    ],
    slot: { tekst: "Don't have a pouf yet?", to: '/en/poufs', link: 'Browse our Moroccan Berber poufs' },
  },

  {
    slug: 'berber-pouf',
    nl: 'berber-poef',
    eyebrow: 'Guide',
    titel: 'Berber poufs: wool, boucherouite or kilim',
    seoTitel: 'Berber pouf: wool, boucherouite or kilim?',
    description: 'What is a Berber pouf, and how do poufs of high-pile Berber wool, boucherouite and kilim differ? A guide to material, feel and care.',
    intro: 'A Berber pouf is made from a vintage Moroccan rug. Which rug it was determines how it looks, how it feels and how you care for it. These are the three kinds you will find in our collection.',
    secties: [
      {
        h: 'What makes a pouf "Berber"?',
        p: [
          'The Amazigh — better known as Berbers — have been weaving rugs in the Atlas Mountains and on the plains of Morocco for centuries. Every village and every family had its own motifs, colours and techniques. A Berber pouf is sewn by hand from one of these rugs, after years of use.',
          'That makes every pouf unique: the pattern depends on which part of the rug the maker chose, and no two rugs are alike. Small irregularities, faded patches or a mended knot are part of it — that is the history of the rug.',
        ],
      },
      {
        h: 'High-pile Berber wool',
        p: [
          'A thick, knotted pile of sheep\'s wool, often undyed ecru with graphic lines in black or brown, or with blocks of warm colour instead. Rugs like these come from the Middle and High Atlas, where winters are cold and a thick rug means a warm floor.',
          'A high-pile wool pouf is soft and warm to sit on and feels the cosiest of all. The pile traps some dust, so regular beating and airing keeps it fresh.',
        ],
        link: { to: '/en/poufs', tekst: 'Browse the wool Berber poufs' },
      },
      {
        h: 'Boucherouite',
        p: [
          'Boucherouite (or boucheroui) is a Moroccan rag rug: knotted from strips of recycled fabric rather than wool. The name comes from a Moroccan Arabic expression for a piece of torn, reused cloth.',
          'The result is exuberant: bright colours, free shapes and patterns you will not find anywhere else. A boucherouite pouf is a real eye-catcher — and one of the most sustainable pieces you can bring into your home, because the material already had a first life.',
        ],
      },
      {
        h: 'Kilim',
        p: [
          'A kilim is flat-woven, without a pile. The motifs — lozenges, diamonds, zigzags — are created in the weave itself. That makes a kilim pouf firmer and stiffer than a high-pile one, with a finer pattern you mostly see up close.',
          'Kilim is the practical choice: it holds little dust, it is easy to beat out and it suits a calmer, cleaner interior.',
        ],
        link: { to: '/en/shop?cat=geweven', tekst: 'Browse the woven poufs' },
      },
      {
        h: 'Which one suits you?',
        lijst: [
          'Want softness and warmth, or a pouf to really sit on by the fire: choose high-pile wool.',
          'Want colour and a piece that gets the conversation going: choose boucherouite.',
          'Want something calm that is easy to care for: choose kilim.',
        ],
        p: ['Torn between two pieces? Feel free to get in touch — we are happy to help you decide.'],
      },
    ],
    slot: { tekst: 'Every piece exists only once.', to: '/en/poufs', link: 'Browse all Berber poufs' },
  },

  {
    slug: 'berber-pouf-vs-leather-pouf',
    nl: 'berber-poef-of-leren-poef',
    eyebrow: 'Guide',
    titel: 'Berber pouf or leather pouf?',
    seoTitel: 'Leather pouf or Berber pouf? The difference',
    description: 'Torn between a Moroccan leather pouf and a Berber pouf made from a vintage rug? An honest comparison of feel, look, care and price.',
    intro: 'Both Moroccan, both handmade — but they are very different pieces. An honest comparison, so you can choose what suits your interior.',
    secties: [
      {
        h: 'The leather pouf',
        p: [
          'The classic Moroccan leather pouf comes from the tanneries of Fez and Marrakech, among other places. It is round, usually made of goat leather, and often hand-embroidered or stitched in an ornate pattern.',
          'Leather feels smooth and cool, is sturdy and easy to wipe clean with a damp cloth. Leather poufs are made in large numbers to set designs, so you can easily find two the same. Over the years the leather develops a beautiful patina.',
        ],
      },
      {
        h: 'The Berber pouf',
        p: [
          'A Berber pouf is sewn from a vintage Moroccan rug — high-pile wool, boucherouite or kilim. It feels soft and warm, and brings texture and colour to a room.',
          'Because every rug is different, every Berber pouf exists only once. What you see in the photo is exactly what you get. Caring for it is different from leather: airing, beating out the dust and dabbing stains locally.',
        ],
      },
      {
        h: 'Side by side',
        lijst: [
          'Feel — leather: smooth, cool and firm. Berber: soft, warm and textile.',
          'Look — leather: classic, refined and uniform. Berber: graphic, colourful or understated, always with character.',
          'Uniqueness — leather: often made in series. Berber: one piece per rug.',
          'Care — leather: wipe with a cloth, condition now and then. Berber: air, beat out, dab stains.',
          'Filling — both are often shipped unfilled and you fill them yourself.',
        ],
        link: { to: '/en/how-to-fill-a-pouf', tekst: 'How to fill a pouf' },
      },
      {
        h: 'Which should you choose?',
        p: [
          'If you are looking for a clean, classic accent that is easy to keep clean, leather is a good choice. If you want a piece that adds texture and warmth and that no one else has, choose a Berber pouf.',
          'At Atelier Nomàd we only sell Berber poufs: each one sewn from a vintage rug, and each available only once.',
        ],
      },
    ],
    slot: { tekst: 'Curious what they look like?', to: '/en/poufs', link: 'Browse the Berber poufs' },
  },
  {
    slug: 'christmas-gift',
    nl: 'kerstcadeau',
    eyebrow: 'Gift',
    titel: 'An original Christmas gift no one else has',
    seoTitel: 'Christmas gift idea: Berber pouf or cushion',
    description: 'Looking for a unique Christmas gift? A handmade Berber cushion (€ 75) or a vintage Moroccan pouf (from € 120): every piece exists only once.',
    intro: 'An original Christmas gift is something the recipient won’t find anywhere else. Our Berber cushions (€ 75) and vintage Moroccan poufs (from € 120) are made by hand and each exists only once: what you see in the photo is exactly what ends up under the tree. We ship within 2–4 working days, and delivery in the province of Antwerp is free.',
    toon: ['kussens', 'poufs'],
    secties: [
      {
        h: 'Why give a Berber pouf or cushion?',
        lijst: [
          'Unique — every pouf is knotted from a different vintage Berber rug, every cushion is woven separately. No one gets the same one.',
          'Made by hand — in Morocco, with techniques passed down for generations.',
          'It lasts — not a gift that disappears into a drawer after the holidays, but a piece that stays in the home for years.',
          'Sustainable — the poufs are made from rugs that already had a first life.',
        ],
        link: { to: '/en/craftsmanship', tekst: 'Read how they are made' },
      },
      {
        h: 'A Christmas gift under € 100: a Berber cushion',
        p: ['A Berber cushion costs € 75 and measures 50 × 40 cm. They are woven from Atlas wool: high-pile and undyed, or with dyed bands, fringes and embroidered symbols. A lovely gift for someone who has just moved, or for someone who has everything.'],
        link: { to: '/en/cushions', tekst: 'Browse the Berber cushions' },
      },
      {
        h: 'The bigger gift: a vintage Moroccan pouf',
        p: ['A Berber pouf costs between € 120 and € 140 and measures 60 × 60 × 20 cm. It is a footstool, an extra seat and a side table in one. Choose between high-pile Berber wool, colourful boucherouite and flat-woven kilim.'],
        link: { to: '/en/poufs', tekst: 'Browse the Berber poufs' },
      },
      {
        h: 'Filled, or as a cover under the tree?',
        p: ['By default we ship the pouf unfilled, as a cover with a zip: it fits in a small parcel and is easy to wrap. The recipient fills it with about 100 litres of filling. Want to give it ready to use? Choose "Filled" for € 9 extra (delivery in Belgium and the Netherlands only).'],
        link: { to: '/en/how-to-fill-a-pouf', tekst: 'How to fill a pouf' },
      },
      {
        h: 'Under the tree in time',
        p: ['We ship within 2–4 working days, from € 9.95 per order (the price depends on the country); delivery in the province of Antwerp is free. Postal services are busy in the weeks before Christmas, so it is best not to order at the last minute.'],
        link: { to: '/en/shipping', tekst: 'All about shipping and delivery' },
      },
      {
        h: 'Not quite right?',
        p: ['You have 14 days after receipt to cancel the purchase; email us your order number and we will send you the return instructions. No reason needed.'],
        link: { to: '/en/shipping', tekst: 'Returns and cancellation' },
      },
    ],
    slot: { tekst: 'Every piece exists only once.', to: '/en/shop', link: 'Browse the whole collection' },
  },
]

export const getGidsEn = (slug) => gidsenEn.find((g) => g.slug === slug)
