// Site content in one place. Pages and components read from here, so the Spanish
// version only needs a translated copy of this file.

export const SITE = {
  name: 'One Happy Picnic Aruba',
  // Full public address without a trailing slash. GitHub Pages builds pass their own.
  url: (process.env.SITE_URL || 'https://onehappypicnicaruba.com').replace(/\/$/, ''),
  staging: Boolean(process.env.STAGING),
  instagram: 'https://www.instagram.com/onehappypicnic.aruba/',
  instagramDm: 'https://ig.me/m/onehappypicnic.aruba',
  handle: '@onehappypicnic.aruba',
  ogImage: '/assets/img/og-image.jpg',
  // Fill these in when Zoe sends them. Empty values hide the links that use them.
  mapPin: '',          // Google Maps link to the meeting point, shown on the golden hour picnic
  googleReviews: '',   // Google Business review link (g.page/r/.../review)
  tripadvisor: '',     // TripAdvisor listing
};

/* ---------- Prices ---------- */
// One place for every number shown on the site and used by the booking form.
// null means the price is not set yet: the form lists the extra and says we confirm the price.
export const PRICES = {
  linkFeePct: 4,
  minHoursAhead: 48,
  perHour: ['photographer'], // extras charged by the hour; the form adds one hour
  extras: { photographer: 300, flowers: null, time: null, wine: null, cake: null, highTable: null, reverend: null },
};

export const NAV = [
  { href: '/picnics/', label: 'Picnics' },
  { href: '/about/', label: 'About' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

export const img = (file) => `/assets/img/${file}`;

/* ---------- Reviews (real Facebook recommendations, lightly trimmed) ---------- */
export const REVIEWS = {
  susan: {
    name: 'Susan R.', context: 'Honeymoon surprise, sent from home',
    text: 'I was looking for a gift for my daughter who is on her honeymoon in Aruba and I found One Happy Picnic Aruba. They set up a sunset picnic with champagne and a beautiful charcuterie board and much more. They even did a photo shoot. It was perfect. My daughter and her husband rated it 10 out of 10.',
  },
  tatyana: {
    name: 'Tatyana C.', context: 'Beach picnic',
    text: 'Besides having a wonderful view, this was a beautiful setup and everything was delivered on time. Amazing service, very attentive. Also very affordable.',
  },
  krizia: {
    name: 'Krizia M.', context: 'Celebration picnic',
    text: 'Very good service, good food. They go the extra mile for the client and you get everything you want.',
  },
  taylor: {
    name: 'Taylor T.', context: '10 year anniversary',
    text: 'I had no idea what to do for my 10 year anniversary, and I saw how amazing her charcuterie boards were. My partner was so surprised, and she put so much love into every detail. So many options to choose from. She made our sunset anniversary picnic one to remember.',
    long: 'I had no idea what to do for my 10 year anniversary, and I saw how amazing her charcuterie boards were. She is new to the picnic side and she did pure perfection. My partner was so surprised, and she put so much love into every detail. So many options to choose from. She made our sunset anniversary picnic one to remember. She printed off photos of my partner and I, had me write a little note and copied it into a cute card, and gave us a glass juice bottle as a keepsake. The lights, the location of the beach. Just amazing, all of it.',
  },
};

/* ---------- Photos used as polaroids ---------- */
export const PHOTOS = {
  'g-golden-table': { w: 600, h: 800, full: true, alt: 'Close view of a sunset picnic table with gold chargers under a blue flower teepee', caption: 'Golden hour table' },
  'g-kiss': { w: 600, h: 750, full: true, alt: 'A couple kissing on patterned cushions beside a flower teepee at sunset', caption: 'Sunset toast' },
  'g-torches': { w: 600, h: 450, full: true, alt: 'A teepee picnic with tiki torches and a heart of candles on the sand at dusk', caption: 'Tiki torches at dusk' },
  'g-long-table': { w: 600, h: 750, full: true, alt: 'A long low table with turquoise plates and a hot pink runner set for a group on the beach', caption: 'Long table for the girls' },
  'g-teepee-sun': { w: 600, h: 600, full: true, alt: 'A teepee with pastel cushions on a woven rug facing the sea in the afternoon', caption: 'Afternoon setup' },
  'g-family': { w: 600, h: 600, full: true, alt: 'A family of three smiling at a breakfast picnic with juice, flowers and pastries', caption: 'Family breakfast' },
  'g-silhouettes': { w: 600, h: 600, full: true, alt: 'Two guests watching the sun drop into the sea from their picnic teepee', caption: 'Watching the sun go down' },
  'g-birthday-23': { w: 600, h: 600, full: true, alt: 'A guest admiring her birthday picnic with a giant number 23 and red cushions', caption: 'Her 23rd birthday' },
  'g-table-spread': { w: 600, h: 450, full: true, alt: 'A picnic table with blue plates, pink runner, fruit basket, flowers and a bottle on ice', caption: 'Table for two' },
  'pol-night-teepee': { w: 600, h: 600, alt: 'A teepee wrapped in warm string lights on the beach at night', caption: 'Teepee under the stars' },
  'pol-night-dinner': { w: 600, h: 799, alt: 'A group at a long dinner table under string lights on the beach at night', caption: 'Dinner under string lights' },
  'pol-proposal-kneel': { w: 600, h: 600, full: true, alt: 'A man on one knee proposing beside a flower teepee and red cushions', caption: 'On one knee' },
  'pol-proposal-ring': { w: 600, h: 268, full: true, alt: 'Close view of an engagement ring on a hand with turquoise nails', caption: 'She said yes' },
  'pol-proposal-hug': { w: 600, h: 468, alt: 'A newly engaged couple hugging beside their picnic teepee at sunset', caption: 'Right after the question' },
  'pol-proposal-night': { w: 600, h: 450, alt: 'Lit MARRY ME letters on the beach at night under a drawn heart', caption: 'MARRY ME after dark' },
  'pol-group-arms': { w: 600, h: 750, alt: 'Seven friends raising their arms under a bamboo arch on the beach', caption: 'Girls trip on the sand' },
  'pol-group-table': { w: 600, h: 750, alt: 'Three friends in sunglasses smiling at a picnic table with flowers and drinks', caption: 'Toast with friends' },
  'pol-board': { w: 394, h: 394, alt: 'A round charcuterie board with fruit, cheese, cured meats and a blue ribbon', caption: 'Board to go' },
  'touch-photos': { w: 480, h: 600, src: 'touch-photos-480.webp', alt: 'Printed couple photos hanging from a line between two bamboo poles above a red heart rug', caption: 'Your photos over the table' },
  'p-charcuterie': { w: 640, h: 800, src: 'p-charcuterie-640.webp', alt: 'A round wooden charcuterie board with strawberries, chocolates, salami and cheese', caption: 'Strawberries, salami and dip' },
};

/* ---------- Questions ---------- */
export const FAQS = {
  length: { q: 'How long does a booking last?', a: ['The golden hour picnic, the private chef dinner and group picnics last two hours. Perfect Yes in Aruba lasts one hour and Magical Forever two. You can add extra time when you book.'] },
  beaches: { q: 'Which beaches do you set up on?', a: ['Eagle Beach and Surfside Beach are our favorites, and we can set up at other beaches on request. Before your booking we send you a map pin of your exact spot.'] },
  price: { q: 'How much does it cost?', a: ['The golden hour picnic starts at $99 per person and the private chef dinner at $135 per person. Perfect Yes in Aruba costs $750 and Magical Forever $1,050. Micro weddings and group picnics are quoted.', 'The booking form adds up your total, extras included, before you send it.'] },
  food: { q: 'What food and drinks are included?', a: ['The golden hour picnic comes with a sharing board from our menu, drinks, a water station and a bottle of Prosecco. The private chef dinner is a three course menu cooked on the beach.', 'Vegetarian, gluten free or allergies? Tell us in the booking form and we adapt the menu.'] },
  deposit: { q: 'Do I need to pay a deposit?', a: ['Yes. A deposit through a secure payment link holds your date and time on our calendar. Payments through the link carry a 4% fee, shown on its own line before you pay.'] },
  cancellation: { q: 'What is your cancellation policy?', a: ['Cancel at least 48 hours before your booking and we refund 75% of what you paid. We keep 25% to cover what we already bought and reserved for you.', 'Cancellations within 48 hours and no shows are not refunded.'] },
  weather: { q: 'What happens if the weather turns?', a: ['Aruba sits outside the hurricane belt and most showers pass in a few minutes. If the weather makes your booking impossible, we move it to another date or refund you.'] },
  advance: { q: 'How far in advance should I book?', a: ['We take bookings at least 48 hours ahead. For a sooner date, send us an availability question from the booking form and we tell you if we can make it.', 'For proposals, micro weddings and holiday weeks, book two weeks ahead.'] },
  kids: { q: 'Are kids welcome?', a: ['Yes. We can adjust the menu for kids.'] },
  restrooms: { q: 'Are there restrooms on the beach?', a: ['No. The beaches where we set up have no public restrooms, so plan a stop before you arrive.'] },
  'own-cake': { q: 'Can I bring my own cake?', a: ['No, outside cakes are not allowed. Order one from us when you book and tell us the flavor and the name to write on it.'] },
  'sunset-start': { q: 'What time does a sunset picnic start?', a: ['About 1 hour and 45 minutes before sunset. Sunset in Aruba moves between about 6:11 PM in November and 7:10 PM in July, and we confirm your exact start time when you book.'] },
  'sunset-beach': { q: 'Which beach is best for a sunset picnic?', a: ['Eagle Beach faces west, so the sun sets over the water in front of your table. Surfside is a calmer beach close to Oranjestad.'] },
  'dinner-menu': { q: 'What is on the dinner menu?', a: ['Three courses cooked by a private chef. The menu changes, so ask us for the current one and we send it on WhatsApp.'] },
  'dinner-chef': { q: 'Is the chef included in the price?', a: ['Yes. The private chef is part of the dinner, not an extra.'] },
  'dinner-table': { q: 'Can we sit at a high table?', a: ['Yes. A high table with regular chairs is an extra at an added cost. Select it in the booking form.'] },
  'proposal-options': { q: 'What is the difference between the two proposal packages?', a: ['Perfect Yes in Aruba lasts one hour and costs $750, with a heart arch in red or pink. Magical Forever lasts two hours and costs $1,050, with lit letters and a full setup instead of the heart.'] },
  'proposal-secret': { q: 'How do you keep the proposal a secret?', a: ['You plan everything with us on WhatsApp and we do not contact your partner. On the day, our team finishes the setup and steps away before you arrive.'] },
  'proposal-photographer': { q: 'Can you book a photographer?', a: ['Yes. A professional photographer costs from $300 per hour, on top of your package. Proposals in Aruba book photographers early, so add one when you book and we coordinate the time so they catch the moment.'] },
  'wedding-size': { q: 'How many guests can come to a micro wedding?', a: ['Up to 40 guests. Tell us your number when you request a quote and we plan the seating and the table for it.'] },
  'wedding-quote': { q: 'How much does a micro wedding cost?', a: ['Each one is quoted. Send us the date, the beach and the number of guests through the booking form and we reply with a quote on WhatsApp.'] },
  'wedding-reverend': { q: 'Can you arrange the officiant?', a: ['Yes. A licensed reverend is an option, and so is a photographer. Select them in the booking form.'] },
  'group-size': { q: 'How many guests can you seat?', a: ['Tell us your group size in the booking form and we confirm the table and the price for it.'] },
  'group-bachelorette': { q: 'Can you decorate for a bachelorette?', a: ['Yes. Tell us the colors and the words for the sign, and we style the table around the bride.'] },
};

export const FAQ_GROUPS = [
  { id: 'booking', title: 'Booking and payment', keys: ['price', 'deposit', 'advance', 'cancellation'] },
  { id: 'on-the-day', title: 'On the day', keys: ['length', 'beaches', 'weather', 'restrooms', 'kids'] },
  { id: 'golden-hour', title: 'Golden hour picnic', keys: ['sunset-start', 'sunset-beach'] },
  { id: 'dinner', title: 'Private chef dinner', keys: ['dinner-menu', 'dinner-chef', 'dinner-table'] },
  { id: 'proposals', title: 'Proposals', keys: ['proposal-options', 'proposal-secret', 'proposal-photographer'] },
  { id: 'weddings', title: 'Micro weddings', keys: ['wedding-size', 'wedding-quote', 'wedding-reverend'] },
  { id: 'groups', title: 'Friends and bachelorettes', keys: ['group-size', 'group-bachelorette'] },
  { id: 'food', title: 'Food and cake', keys: ['food', 'own-cake'] },
];

/* ---------- Timelines ("How it works") ---------- */
// The same four steps for every service; each service picks its own photos and times.
// kind: today | sameday | start | sunset | end | nstart | nend computes a live time; static shows the label
export const FLOW = [
  { title: 'Book your picnic', text: 'Choose the experience, the date and the number of guests. The form shows your total before you send it.' },
  { title: 'Confirm your booking', text: 'Pay the deposit through the secure link we send. Then we coordinate the details with you on WhatsApp.' },
  { title: 'Your picnic awaits', text: 'Our team sets everything up before you arrive. Follow the map pin to your spot.' },
  { title: "Let's make it perfect", text: 'Sit down and enjoy it. We take care of every detail and pack everything away when you are done.' },
];
const flow = (head, kinds, pics) => ({
  ...head,
  steps: FLOW.map((s, i) => ({ ...s, kind: kinds[i][0], label: kinds[i][1], img: pics[i][0], thumb: pics[i][1], alt: pics[i][2] })),
});
const NOTE = ['touch-note-720.webp', 'touch-note-480.webp', 'A framed you and me always card beside roses on a turquoise runner'];
export const TIMELINES = {
  picnic: flow({ title: 'From first message to golden hour', pill: 'pill-sunset.webp', live: true },
    [['today', 'Today'], ['sameday', 'Same day'], ['start', '4:30 PM'], ['end', '6:30 PM']],
    [['g-golden-table-900.webp', 'g-golden-table-600.webp', 'A sunset picnic table with gold chargers under a flower teepee'], NOTE,
      ['included-1000.webp', 'included-640.webp', 'A picnic table styled with pink napkins and flowers under a glowing lantern'],
      ['g-kiss-900.webp', 'g-kiss-600.webp', 'A couple kissing on patterned cushions at sunset']]),
  dinner: flow({ title: 'From first message to dinner by the sea', pill: 'pill-teepee.webp', live: true },
    [['today', 'Today'], ['sameday', 'Same day'], ['nstart', '6:45 PM'], ['nend', '8:45 PM']],
    [['g-golden-table-900.webp', 'g-golden-table-600.webp', 'A table with gold chargers under a flower teepee'], NOTE,
      ['p-moonlight-1000.webp', 'p-moonlight-640.webp', 'Two guests smiling inside a teepee lit with warm string lights at night'],
      ['pol-night-dinner-600.webp', 'pol-night-dinner-600.webp', 'Guests at a long dinner table under string lights on the beach at night']]),
  proposal: flow({ title: 'How we plan the question', pill: 'pill-kiss.webp', live: true },
    [['static', 'Two weeks before'], ['static', 'When you book'], ['start', '4:30 PM'], ['sunset', '6:22 PM']],
    [['pol-proposal-hug-600.webp', 'pol-proposal-hug-600.webp', 'A couple hugging beside their picnic teepee at sunset'], NOTE,
      ['exp-proposal-960.webp', 'exp-proposal-640.webp', 'Lit MARRY ME letters behind a flower teepee on the beach'],
      ['pol-proposal-kneel-900.webp', 'pol-proposal-kneel-600.webp', 'A man on one knee proposing beside a flower teepee']]),
  wedding: flow({ title: 'How we plan a wedding on the sand', pill: 'pill-golden.webp', live: true },
    [['static', 'Months ahead'], ['static', 'After you book'], ['start', '4:30 PM'], ['sunset', '6:22 PM']],
    [['p-wedding-1000.webp', 'p-wedding-640.webp', 'Guests at a long dinner table under string lights on the beach at night'], NOTE,
      ['g-long-table-900.webp', 'g-long-table-600.webp', 'A long low table with turquoise plates and a pink runner on the beach'],
      ['pol-proposal-kneel-900.webp', 'pol-proposal-kneel-600.webp', 'A couple on the sand at sunset beside a flower teepee']]),
};

/* ---------- Standard "what's included" (golden hour and group picnics) ---------- */
export const INCLUDED = [
  { icon: 'tent', title: 'The setup', text: 'Bamboo teepee, low wooden table, cushions, blankets and table decoration.' },
  { icon: 'fork-knife', title: 'A board to share', text: 'A sharing board from our menu. Tell us about allergies when you book.' },
  { icon: 'champagne', title: 'Drinks on ice', text: 'Drinks in a cooler, a water station and a bottle of Prosecco.' },
  { icon: 'camera', title: 'Two Instax Mini photos', text: 'Two instant photos printed on the spot to take home.' },
  { icon: 'music-notes', title: 'Speaker and sign', text: 'A Bluetooth speaker for your playlist and a sign with your names or your message.' },
  { icon: 'map-pin', title: 'Beach permit', text: 'We get the permit and send you a map pin of your spot.' },
];

/* ---------- Extras with a price (amounts live in PRICES.extras) ---------- */
export const EXTRAS = {
  photographer: { label: 'Professional photographer', icon: 'camera' },
  flowers: { label: 'Fresh flowers', icon: 'flower-tulip' },
  time: { label: 'Extra time', icon: 'clock' },
  wine: { label: 'Extra wine', icon: 'champagne' },
  cake: { label: 'Cake with a name on it', icon: 'cake' },
  highTable: { label: 'High table and regular chairs', icon: 'fork-knife' },
  reverend: { label: 'Licensed reverend', icon: 'certificate' },
};

/* ---------- Services ---------- */
// price.per: 'person' (amount × guests), 'package' (one amount per booking option) or 'quote'.
export const EXPERIENCES = [
  {
    slug: 'golden-hour-picnic', name: 'Golden hour picnic', booking: 'Golden hour picnic',
    price: { per: 'person', amount: 99 },
    card: { img: 'exp-sunset', alt: 'A couple sitting on a blue blanket next to a flower teepee as the sun sets over the sea', text: 'An intimate picnic at sunset. We time it so the sun goes down while you are at the table.', meta: '2 hours · From 2 guests · From $99 per person', cta: 'See the golden hour picnic' },
    seo: { title: 'Golden hour sunset picnic in Aruba | One Happy Picnic', description: 'A private golden hour picnic in Aruba, timed to the sunset, with a sharing board, drinks and a bottle of Prosecco on the sand. Two hours, from $99 per person.' },
    h1: 'Golden hour picnic in Aruba', faqTitle: 'Golden hour picnic questions',
    intro: 'An intimate picnic experience infused with the timeless beauty of sunset.',
    hero: { img: 'p-sunset', w: 1000, h: 1250, alt: 'A bamboo teepee with pink flowers over a picnic table and cushions on the sand at sunset' },
    facts: [['Duration', '2 hours'], ['Guests', 'From 2'], ['Location', { text: 'Eagle Beach or Surfside', pin: true }], ['Price', 'From $99 per person']],
    includedLead: 'Your golden hour picnic includes everything below.',
    extraKeys: ['photographer', 'flowers', 'cake', 'time'],
    timeline: 'picnic', photos: ['g-golden-table', 'g-silhouettes', 'g-teepee-sun'],
    reviews: ['susan', 'taylor'], faqs: ['sunset-start', 'sunset-beach', 'price', 'own-cake'],
  },
  {
    slug: 'private-chef-dinner', name: 'Seaside private chef dinner', booking: 'Seaside private chef dinner',
    price: { per: 'person', amount: 135 }, defaultTime: 'stars',
    card: { img: 'exp-moonlight', alt: 'Two guests smiling inside a teepee lit with warm string lights and flowers on the beach at night', text: 'An exclusive dinner by the sea, with a private chef cooking three courses for you.', meta: '2 hours · From 2 guests · From $135 per person', cta: 'See the private chef dinner' },
    seo: { title: 'Private chef dinner on the beach in Aruba | One Happy Picnic', description: 'An exclusive seaside dinner in Aruba with a private chef: three courses cooked on the beach, two hours at your table, from $135 per person.' },
    h1: 'Seaside private chef dinner in Aruba', faqTitle: 'Private chef dinner questions',
    ctaLabel: 'Book this dinner', secondary: 'Request the menu', extrasTitle: 'Add to your dinner',
    intro: 'An exclusive dinner by the sea with a private chef. Three courses cooked on the beach and served at your table.',
    hero: { img: 'p-moonlight', w: 1000, h: 1250, alt: 'Two guests smiling inside a teepee lit with warm string lights and flowers at night' },
    facts: [['Duration', '2 hours'], ['Guests', 'From 2'], ['Menu', 'Three courses'], ['Price', 'From $135 per person']],
    includedTitle: 'Included in your dinner',
    includedLead: 'The chef is part of the dinner, not an extra. The menu changes, so ask us for the current one.',
    included: [
      { icon: 'fork-knife', title: 'A private chef', text: 'The chef cooks on the beach and serves each course at your table.' },
      { icon: 'note-pencil', title: 'A three course menu', text: 'The menu changes with the season. We send you the current one on WhatsApp.' },
      { icon: 'tent', title: 'Your table by the sea', text: 'A styled table set facing the water, ready when you arrive.' },
      { icon: 'map-pin', title: 'Beach permit', text: 'We get the permit and send you a map pin of your spot.' },
    ],
    extraKeys: ['photographer', 'flowers', 'time', 'wine', 'cake', 'highTable'],
    timeline: 'dinner', photos: ['pol-night-teepee', 'pol-night-dinner', 'g-table-spread'],
    reviews: ['tatyana', 'krizia'], faqs: ['dinner-menu', 'dinner-chef', 'dinner-table', 'weather'],
  },
  {
    slug: 'proposal-setup', name: 'Proposals', booking: 'Proposal',
    price: { per: 'package', amounts: [750, 1050] },
    bookingOptions: ['Perfect Yes in Aruba (1 hour)', 'Magical Forever (2 hours)'],
    heartOption: 0,
    options: {
      heading: 'Unforgettable proposal',
      lead: 'Two packages with the price up front. Pick one and book it online. A professional photographer can join either one.',
      items: [
        { title: 'Perfect Yes in Aruba', meta: '1 hour · $750', text: 'A heart arch on the sand in red or pink, set up for the moment you ask.', list: ['Heart arch in red or pink', 'Setup and cleanup', 'Beach permit'] },
        { title: 'Magical Forever', meta: '2 hours · $1,050', text: 'Lit letters and a full setup on the sand, with time to celebrate after the yes.', list: ['Lit MARRY ME letters', 'Full setup on the sand', 'Setup and cleanup', 'Beach permit'] },
      ],
      cta: 'Book this package',
    },
    card: { img: 'exp-proposal', alt: 'Lit marquee letters spelling Marry Me behind a flower teepee and picnic table on the beach', text: 'Perfect Yes in Aruba, one hour with a heart arch, or Magical Forever, two hours with lit letters.', meta: '1 or 2 hours · From $750', cta: 'See the proposal packages' },
    seo: { title: 'Proposal setup in Aruba: Perfect Yes and Magical Forever | One Happy Picnic', description: 'Two beach proposal packages in Aruba: Perfect Yes in Aruba with a heart arch for $750, or Magical Forever with lit letters for $1,050. Add a photographer.' },
    h1: 'Proposal setup in Aruba', faqTitle: 'Proposal questions',
    ctaLabel: 'Plan your proposal', extrasTitle: 'Add to your proposal',
    intro: 'Two packages for the moment you ask, each with its price up front. We plan the timing with you on WhatsApp so your partner has no idea until you kneel.',
    hero: { img: 'exp-proposal', w: 960, h: 720, alt: 'Lit MARRY ME letters behind a flower teepee and picnic table on the beach', aspect: '4 / 3', sizes: [640, 960] },
    facts: [['Perfect Yes in Aruba', '1 hour · $750'], ['Magical Forever', '2 hours · $1,050'], ['Best time', 'Golden hour'], ['Photographer', 'From $300 per hour']],
    includedTitle: 'Planned with you, kept secret',
    includedLead: 'Both packages include the planning, the setup and the cleanup.',
    included: [
      { icon: 'heart', title: 'The setup for the question', text: 'A heart arch in red or pink, or lit letters, depending on the package.' },
      { icon: 'chat-circle-text', title: 'Planned on WhatsApp', text: 'We plan everything with you and never contact your partner.' },
      { icon: 'broom', title: 'Setup and cleanup', text: 'Our team leaves before you arrive and comes back after.' },
      { icon: 'map-pin', title: 'Beach permit', text: 'We get the permit and send you a map pin of your spot.' },
    ],
    extraKeys: ['photographer', 'flowers'],
    timeline: 'proposal', photos: ['pol-proposal-kneel', 'pol-proposal-ring', 'pol-proposal-night'],
    reviews: ['susan', 'taylor'], faqs: ['proposal-options', 'proposal-secret', 'proposal-photographer'],
  },
  {
    slug: 'micro-weddings', name: 'Micro weddings', booking: 'Micro wedding',
    price: { per: 'quote' },
    ctaLabel: 'Request a quote', includedTitle: 'What we can set up for your day', extrasTitle: 'Add to your wedding',
    final: { title: 'Tell us your date and your guest list', text: 'Micro weddings and vow renewals for up to 40 guests, quoted on WhatsApp.' },
    card: { img: 'exp-wedding', alt: 'Guests at a long dinner table under a pergola with string lights on the beach at night', text: 'A micro wedding or vow renewal on the sand for up to 40 guests, with a licensed reverend and a photographer as options.', meta: 'Up to 40 guests · Quote', cta: 'See micro weddings' },
    seo: { title: 'Micro weddings on the beach in Aruba | One Happy Picnic', description: 'Plan a micro wedding or vow renewal on the beach in Aruba for up to 40 guests: a ceremony on the sand at sunset, a long table, a licensed reverend and a photographer as options.' },
    h1: 'Micro weddings in Aruba', faqTitle: 'Micro wedding questions',
    intro: 'A ceremony on the sand at sunset and a long table for up to 40 guests. Add a licensed reverend and a photographer. Each wedding is quoted, so send us the date and the guest list.',
    hero: { img: 'p-wedding', w: 1000, h: 1250, alt: 'Guests smiling at a long dinner table under a pergola with string lights and greenery on the beach at night, with two chefs behind them' },
    facts: [['Guests', 'Up to 40'], ['Best time', 'Golden hour'], ['Options', 'Reverend, photographer'], ['Price', 'Quote on WhatsApp']],
    includedLead: 'We plan each wedding with you. These are the parts most couples ask for.',
    included: [
      { icon: 'heart', title: 'A ceremony on the sand', text: 'An arch and seating for your guests, facing the sea.' },
      { icon: 'users-three', title: 'One long table', text: 'Dinner for up to 40 guests under string lights.' },
      { icon: 'certificate', title: 'A licensed reverend', text: 'An authorized officiant for the ceremony, as an option.' },
      { icon: 'camera', title: 'A photographer', text: 'A professional photographer, from $300 per hour.' },
    ],
    extraKeys: ['reverend', 'photographer', 'flowers'],
    timeline: 'wedding', photos: ['pol-night-dinner', 'g-long-table', 'pol-proposal-hug'],
    reviews: ['susan', 'krizia'], faqs: ['wedding-size', 'wedding-quote', 'wedding-reverend', 'weather'],
  },
  {
    slug: 'group-bachelorette-picnic', name: 'Friends and bachelorettes', booking: 'Friends or bachelorette',
    price: { per: 'quote' },
    card: { img: 'exp-friends', alt: 'A group of seven friends posing under a bamboo arch with string lights on the beach', text: "A long low table for a girls' trip or a bachelorette, with a cushion and a plate for each guest.", meta: 'Groups welcome · Long table', cta: 'See group picnics' },
    seo: { title: 'Bachelorette and group picnics in Aruba | One Happy Picnic', description: "Private beach picnics in Aruba for bachelorettes, girls' trips and family groups, with a long low table, food and drinks on the sand." },
    h1: 'Group and bachelorette picnics in Aruba', faqTitle: 'Group picnic questions',
    intro: "A long low table on the sand with a cushion, a plate and a glass for each guest. We set it up for girls' trips, bachelorettes and family reunions.",
    hero: { img: 'g-long-table', w: 900, h: 1124, alt: 'A long low table with turquoise plates and a hot pink runner set for a group on the beach', sizes: [600, 900] },
    facts: [['Duration', '2 hours'], ['Table', 'One long table'], ['Guests', 'Groups welcome'], ['Price', 'Quote on WhatsApp']],
    includedLead: 'Group picnics include everything below, set for the whole table.',
    extraKeys: ['photographer', 'flowers', 'cake', 'time'],
    timeline: 'picnic', photos: ['pol-group-arms', 'g-long-table', 'pol-group-table'],
    reviews: ['krizia', 'tatyana'], faqs: ['group-size', 'group-bachelorette', 'own-cake', 'advance'],
  },
];

export const experienceBySlug = (slug) => EXPERIENCES.find((e) => e.slug === slug);
