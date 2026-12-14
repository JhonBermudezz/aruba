// Spanish content. Reuses the English structure (photos, times, keys) and replaces the words.
import { EXPERIENCES as EN_EXP, FAQS as EN_FAQS, TIMELINES as EN_TL, PHOTOS as EN_PHOTOS, REVIEWS as EN_REVIEWS, EXTRAS as EN_EXTRAS } from './site.js';

const merge = (base, over) => Object.fromEntries(Object.entries(base).map(([k, v]) => [k, { ...v, ...(over[k] || {}) }]));

// Reviews stay in the guests' own words (English); only the context line is translated.
export const REVIEWS = merge(EN_REVIEWS, {
  susan: { context: 'Sorpresa de luna de miel, enviada desde casa' },
  tatyana: { context: 'Picnic en la playa' },
  krizia: { context: 'Picnic de celebración' },
  taylor: { context: 'Aniversario de 10 años' },
});

export const PHOTOS = merge(EN_PHOTOS, {
  'g-golden-table': { alt: 'Mesa de picnic al atardecer con platos dorados bajo un tipi de flores azules', caption: 'Mesa en la hora dorada' },
  'g-kiss': { alt: 'Pareja besándose sobre cojines junto a un tipi de flores al atardecer', caption: 'Brindis al atardecer' },
  'g-torches': { alt: 'Picnic con tipi, antorchas y un corazón de velas en la arena al anochecer', caption: 'Antorchas al anochecer' },
  'g-long-table': { alt: 'Mesa larga y baja con platos turquesa y camino fucsia para un grupo en la playa', caption: 'Mesa larga para las amigas' },
  'g-teepee-sun': { alt: 'Tipi con cojines pastel sobre una alfombra frente al mar en la tarde', caption: 'Montaje de tarde' },
  'g-family': { alt: 'Familia sonriendo en un picnic de desayuno con jugo, flores y pan dulce', caption: 'Desayuno en familia' },
  'g-silhouettes': { alt: 'Dos invitados mirando cómo el sol cae en el mar desde su tipi', caption: 'Mirando la puesta de sol' },
  'g-birthday-23': { alt: 'Invitada mirando su picnic de cumpleaños con un número 23 gigante y cojines rojos', caption: 'Sus 23 años' },
  'g-table-spread': { alt: 'Mesa con platos azules, camino rosado, canasta de frutas, flores y una botella en hielo', caption: 'Mesa para dos' },
  'pol-night-teepee': { alt: 'Tipi con luces cálidas en la playa de noche', caption: 'Tipi bajo las estrellas' },
  'pol-night-dinner': { alt: 'Grupo en una cena larga bajo luces en la playa de noche', caption: 'Cena bajo las luces' },
  'pol-proposal-kneel': { alt: 'Hombre arrodillado pidiendo matrimonio junto a un tipi de flores y cojines rojos', caption: 'De rodillas' },
  'pol-proposal-ring': { alt: 'Primer plano de un anillo de compromiso en una mano con uñas turquesa', caption: 'Dijo que sí' },
  'pol-proposal-hug': { alt: 'Pareja recién comprometida abrazándose junto a su tipi al atardecer', caption: 'Justo después de la pregunta' },
  'pol-proposal-night': { alt: 'Letras MARRY ME iluminadas en la playa de noche bajo un corazón', caption: 'MARRY ME de noche' },
  'pol-group-arms': { alt: 'Siete amigas con los brazos arriba bajo un arco de bambú en la playa', caption: 'Viaje de amigas' },
  'pol-group-table': { alt: 'Tres amigas con gafas de sol sonriendo en una mesa de picnic con flores', caption: 'Brindis entre amigas' },
  'pol-board': { alt: 'Tabla redonda de charcutería con fruta, quesos, embutidos y un lazo azul', caption: 'Tabla para llevar' },
  'touch-photos': { alt: 'Fotos impresas de una pareja colgadas entre dos palos de bambú sobre una alfombra de corazón', caption: 'Tus fotos sobre la mesa' },
  'p-charcuterie': { alt: 'Tabla de charcutería con fresas, chocolates, salami y queso', caption: 'Fresas, salami y dip' },
});

export const INCLUDED = [
  { icon: 'tent', title: 'El montaje', text: 'Tipi de bambú, mesa baja de madera, cojines, mantas y decoración de mesa.' },
  { icon: 'fork-knife', title: 'Una tabla para compartir', text: 'Una tabla de nuestro menú. Cuéntanos de alergias al reservar.' },
  { icon: 'champagne', title: 'Bebidas frías', text: 'Bebidas en hielera, estación de agua y una botella de Prosecco.' },
  { icon: 'camera', title: 'Dos fotos Instax Mini', text: 'Dos fotos instantáneas impresas ahí mismo para llevar.' },
  { icon: 'music-notes', title: 'Parlante y letrero', text: 'Un parlante Bluetooth para tu música y un letrero con sus nombres o tu mensaje.' },
  { icon: 'map-pin', title: 'Permiso de playa', text: 'Sacamos el permiso y te mandamos el pin de tu lugar.' },
];

export const EXTRAS = merge(EN_EXTRAS, {
  photographer: { label: 'Fotógrafo profesional' },
  flowers: { label: 'Flores naturales' },
  time: { label: 'Tiempo extra' },
  wine: { label: 'Vino extra' },
  cake: { label: 'Torta con nombre' },
  highTable: { label: 'Mesa alta y sillas normales' },
  reverend: { label: 'Reverendo autorizado' },
});

export const FAQS = merge(EN_FAQS, {
  length: { q: '¿Cuánto dura una reserva?', a: ['El picnic en la hora dorada, la cena con chef privado y los picnics de grupo duran dos horas. Perfect Yes in Aruba dura una hora y Magical Forever dos. Puedes sumar tiempo al reservar.'] },
  beaches: { q: '¿En qué playas montan?', a: ['Eagle Beach y Surfside Beach son nuestras favoritas, y montamos en otras playas si lo pides. Antes de tu reserva te mandamos el pin exacto del lugar.'] },
  price: { q: '¿Cuánto cuesta?', a: ['El picnic en la hora dorada empieza en USD 99 por persona y la cena con chef privado en USD 135 por persona. Perfect Yes in Aruba cuesta USD 750 y Magical Forever USD 1.050. Las micro bodas y los picnics de grupo se cotizan.', 'El formulario de reserva suma tu total, con extras, antes de enviarlo.'] },
  food: { q: '¿Qué comida y bebida incluye?', a: ['El picnic en la hora dorada trae una tabla para compartir de nuestro menú, bebidas, estación de agua y una botella de Prosecco. La cena con chef privado es un menú de tres tiempos cocinado en la playa.', '¿Vegetariano, sin gluten o alergias? Dínoslo en el formulario y adaptamos el menú.'] },
  deposit: { q: '¿Tengo que pagar un abono?', a: ['Sí. Un abono por link de pago seguro aparta tu fecha y hora en el calendario. Los pagos por link tienen un recargo del 4%, que ves en una línea aparte antes de pagar.'] },
  cancellation: { q: '¿Cuál es la política de cancelación?', a: ['Cancela al menos 48 horas antes de tu reserva y te devolvemos el 75% de lo que pagaste. Nos quedamos con el 25% para cubrir lo que ya compramos y reservamos para ti.', 'Las cancelaciones con menos de 48 horas y las ausencias no tienen reembolso.'] },
  weather: { q: '¿Qué pasa si cambia el clima?', a: ['Aruba está fuera de la zona de huracanes y la mayoría de lloviznas pasan en minutos. Si el clima no deja hacer tu reserva, la pasamos a otra fecha o te devolvemos el dinero.'] },
  advance: { q: '¿Con cuánta anticipación reservo?', a: ['Recibimos reservas con al menos 48 horas de anticipación. Para una fecha más cercana, mándanos una consulta de disponibilidad desde el formulario y te decimos si podemos.', 'Para propuestas, micro bodas y semanas festivas, reserva con dos semanas.'] },
  kids: { q: '¿Pueden ir niños?', a: ['Sí. Adaptamos el menú para niños.'] },
  restrooms: { q: '¿Hay baños en la playa?', a: ['No. Las playas donde montamos no tienen baños públicos, así que pasa por uno antes de llegar.'] },
  'own-cake': { q: '¿Puedo llevar mi propia torta?', a: ['No, no se permiten tortas de afuera. Pídela con nosotros al reservar y dinos el sabor y el nombre que va escrito.'] },
  'sunset-start': { q: '¿A qué hora empieza un picnic al atardecer?', a: ['Más o menos 1 hora y 45 minutos antes de la puesta de sol. En Aruba el sol se pone entre las 6:11 PM de noviembre y las 7:10 PM de julio, y te confirmamos la hora exacta al reservar.'] },
  'sunset-beach': { q: '¿Qué playa es mejor para ver el atardecer?', a: ['Eagle Beach mira al oeste, así que el sol se pone sobre el mar frente a tu mesa. Surfside es una playa más tranquila cerca de Oranjestad.'] },
  'dinner-menu': { q: '¿Qué hay en el menú de la cena?', a: ['Tres tiempos cocinados por un chef privado. El menú cambia, así que pídenos el actual y te lo mandamos por WhatsApp.'] },
  'dinner-chef': { q: '¿El chef está incluido en el precio?', a: ['Sí. El chef privado es parte de la cena, no un extra.'] },
  'dinner-table': { q: '¿Podemos sentarnos en una mesa alta?', a: ['Sí. La mesa alta con sillas normales es un extra con costo adicional. Márcala en el formulario de reserva.'] },
  'proposal-options': { q: '¿Qué diferencia hay entre los dos paquetes de propuesta?', a: ['Perfect Yes in Aruba dura una hora y cuesta USD 750, con un arco de corazón rojo o rosado. Magical Forever dura dos horas y cuesta USD 1.050, con letras iluminadas y un montaje completo en lugar del corazón.'] },
  'proposal-secret': { q: '¿Cómo guardan el secreto de la propuesta?', a: ['Planeas todo con nosotros por WhatsApp y nunca contactamos a tu pareja. Ese día el equipo termina el montaje y se retira antes de que lleguen.'] },
  'proposal-photographer': { q: '¿Pueden conseguir un fotógrafo?', a: ['Sí. Un fotógrafo profesional cuesta desde USD 300 por hora, aparte del paquete. En Aruba los fotógrafos de propuestas se reservan con tiempo, así que agrégalo al reservar y coordinamos la hora para que capture el momento.'] },
  'wedding-size': { q: '¿Cuántos invitados pueden ir a una micro boda?', a: ['Hasta 40 invitados. Dinos el número al pedir la cotización y planeamos las sillas y la mesa para ellos.'] },
  'wedding-quote': { q: '¿Cuánto cuesta una micro boda?', a: ['Cada una se cotiza. Envíanos la fecha, la playa y el número de invitados desde el formulario de reserva y te respondemos con una cotización por WhatsApp.'] },
  'wedding-reverend': { q: '¿Pueden conseguir quién oficie?', a: ['Sí. Un reverendo autorizado es una opción, igual que el fotógrafo. Márcalos en el formulario de reserva.'] },
  'group-size': { q: '¿Para cuántas personas montan?', a: ['Dinos el tamaño del grupo en el formulario de reserva y te confirmamos la mesa y el precio.'] },
  'group-bachelorette': { q: '¿Decoran para despedidas de soltera?', a: ['Sí. Dinos los colores y las palabras del letrero, y montamos la mesa alrededor de la novia.'] },
});

export const FAQ_GROUPS = [
  { id: 'reservas', title: 'Reservas y pagos', keys: ['price', 'deposit', 'advance', 'cancellation'] },
  { id: 'el-dia', title: 'El día de tu reserva', keys: ['length', 'beaches', 'weather', 'restrooms', 'kids'] },
  { id: 'hora-dorada', title: 'Picnic en la hora dorada', keys: ['sunset-start', 'sunset-beach'] },
  { id: 'cena', title: 'Cena con chef privado', keys: ['dinner-menu', 'dinner-chef', 'dinner-table'] },
  { id: 'propuestas', title: 'Propuestas', keys: ['proposal-options', 'proposal-secret', 'proposal-photographer'] },
  { id: 'bodas', title: 'Micro bodas', keys: ['wedding-size', 'wedding-quote', 'wedding-reverend'] },
  { id: 'grupos', title: 'Grupos y despedidas', keys: ['group-size', 'group-bachelorette'] },
  { id: 'comida', title: 'Comida y torta', keys: ['food', 'own-cake'] },
];

// The four steps keep the English photos and times; only the words change.
const FLOW_ES = [
  { title: 'Reserva tu picnic', text: 'Elige la experiencia, la fecha y cuántas personas van. El formulario te muestra el total antes de enviarlo.' },
  { title: 'Confirma tu reserva', text: 'Paga el abono con el link seguro que te mandamos. Luego coordinamos los detalles contigo por WhatsApp.' },
  { title: 'Tu picnic te espera', text: 'El equipo monta todo antes de que llegues. Sigue el pin hasta tu lugar.' },
  { title: 'Lo hacemos perfecto', text: 'Siéntate y disfruta. Nos encargamos de cada detalle y recogemos todo cuando terminen.' },
];
const LABELS_ES = { Today: 'Hoy', 'Same day': 'El mismo día', 'Two weeks before': 'Dos semanas antes', 'When you book': 'Al reservar', 'Months ahead': 'Meses antes', 'After you book': 'Al reservar' };
const ALTS_ES = {
  'g-golden-table': 'Mesa de picnic con platos dorados bajo un tipi de flores',
  'touch-note': 'Tarjeta enmarcada junto a rosas en un camino turquesa',
  included: 'Mesa con servilletas rosadas y flores bajo un farol',
  'g-kiss': 'Pareja besándose sobre cojines al atardecer',
  'p-moonlight': 'Dos invitados sonriendo dentro de un tipi con luces de noche',
  'pol-night-dinner': 'Invitados en una cena larga bajo luces en la playa de noche',
  'pol-proposal-hug': 'Pareja abrazada junto a su tipi al atardecer',
  'exp-proposal': 'Letras MARRY ME iluminadas detrás de un tipi de flores',
  'pol-proposal-kneel': 'Hombre arrodillado pidiendo matrimonio junto a un tipi',
  'p-wedding': 'Invitados en una mesa larga bajo luces en la playa de noche',
  'g-long-table': 'Mesa larga y baja con platos turquesa y camino rosado en la playa',
};
const altFor = (file) => ALTS_ES[file.replace(/-\d+\.webp$/, '')];
const TITLES_ES = {
  picnic: 'Del primer mensaje a la hora dorada',
  dinner: 'Del primer mensaje a la cena frente al mar',
  proposal: 'Cómo planeamos la pregunta',
  wedding: 'Cómo planeamos una boda en la arena',
};
export const TIMELINES = Object.fromEntries(Object.entries(EN_TL).map(([key, tl]) => [key, {
  ...tl,
  title: TITLES_ES[key],
  steps: tl.steps.map((s, i) => ({ ...s, ...FLOW_ES[i], label: LABELS_ES[s.label] || s.label, alt: altFor(s.thumb) || s.alt })),
}]));

const ES_EXP = {
  'golden-hour-picnic': {
    slugEs: 'picnic-en-la-hora-dorada', name: 'Picnic en la hora dorada', booking: 'Picnic en la hora dorada',
    card: { text: 'Un picnic íntimo al atardecer. Lo cuadramos para que el sol se ponga mientras estás en la mesa.', meta: '2 horas · Desde 2 personas · Desde USD 99 por persona', cta: 'Ver el picnic en la hora dorada', alt: 'Pareja sentada en una manta azul junto a un tipi de flores al atardecer' },
    seo: { title: 'Picnic al atardecer en la hora dorada en Aruba | One Happy Picnic', description: 'Picnic privado en la hora dorada en Aruba, al ritmo del atardecer, con tabla para compartir, bebidas y una botella de Prosecco en la arena. Dos horas, desde USD 99 por persona.' },
    h1: 'Picnic en la hora dorada en Aruba', faqTitle: 'Preguntas del picnic en la hora dorada',
    intro: 'Un picnic íntimo con toda la belleza del atardecer.',
    facts: [['Duración', '2 horas'], ['Personas', 'Desde 2'], ['Ubicación', { text: 'Eagle Beach o Surfside', pin: true }], ['Precio', 'Desde USD 99 por persona']],
    includedTitle: 'Lo que incluye tu picnic en la hora dorada',
    includedLead: 'Tu picnic en la hora dorada incluye todo lo de abajo.',
    hero: { alt: 'Tipi de bambú con flores rosadas sobre una mesa y cojines en la arena al atardecer' },
  },
  'private-chef-dinner': {
    slugEs: 'cena-con-chef-privado', name: 'Cena frente al mar con chef privado', booking: 'Cena frente al mar con chef privado',
    card: { text: 'Una cena exclusiva frente al mar, con un chef privado que cocina tres tiempos para ustedes.', meta: '2 horas · Desde 2 personas · Desde USD 135 por persona', cta: 'Ver la cena con chef privado', alt: 'Dos invitados sonriendo dentro de un tipi con luces y flores de noche' },
    seo: { title: 'Cena con chef privado en la playa en Aruba | One Happy Picnic', description: 'Una cena exclusiva frente al mar en Aruba con chef privado: tres tiempos cocinados en la playa, dos horas en tu mesa, desde USD 135 por persona.' },
    h1: 'Cena frente al mar con chef privado en Aruba', faqTitle: 'Preguntas de la cena con chef privado',
    ctaLabel: 'Reservar esta cena', secondary: 'Pedir el menú', extrasTitle: 'Agrega a tu cena',
    intro: 'Una cena exclusiva frente al mar con chef privado. Tres tiempos cocinados en la playa y servidos en tu mesa.',
    facts: [['Duración', '2 horas'], ['Personas', 'Desde 2'], ['Menú', 'Tres tiempos'], ['Precio', 'Desde USD 135 por persona']],
    includedTitle: 'Lo que incluye tu cena',
    includedLead: 'El chef es parte de la cena, no un extra. El menú cambia, así que pídenos el actual.',
    included: [
      { icon: 'fork-knife', title: 'Un chef privado', text: 'El chef cocina en la playa y sirve cada tiempo en tu mesa.' },
      { icon: 'note-pencil', title: 'Menú de tres tiempos', text: 'El menú cambia con la temporada. Te mandamos el actual por WhatsApp.' },
      { icon: 'tent', title: 'Tu mesa frente al mar', text: 'Una mesa decorada mirando al agua, lista cuando llegas.' },
      { icon: 'map-pin', title: 'Permiso de playa', text: 'Sacamos el permiso y te mandamos el pin de tu lugar.' },
    ],
    hero: { alt: 'Dos invitados sonriendo dentro de un tipi con luces cálidas y flores de noche' },
  },
  'proposal-setup': {
    slugEs: 'propuesta-de-matrimonio', name: 'Propuestas', booking: 'Propuesta',
    bookingOptions: ['Perfect Yes in Aruba (1 hora)', 'Magical Forever (2 horas)'],
    options: {
      heading: 'Una propuesta inolvidable',
      lead: 'Dos paquetes con el precio a la vista. Elige uno y resérvalo en línea. Cualquiera de los dos puede sumar un fotógrafo profesional.',
      items: [
        { title: 'Perfect Yes in Aruba', meta: '1 hora · USD 750', text: 'Un arco de corazón en la arena, rojo o rosado, listo para el momento de la pregunta.', list: ['Arco de corazón rojo o rosado', 'Montaje y recogida', 'Permiso de playa'] },
        { title: 'Magical Forever', meta: '2 horas · USD 1.050', text: 'Letras iluminadas y un montaje completo en la arena, con tiempo para celebrar después del sí.', list: ['Letras MARRY ME iluminadas', 'Montaje completo en la arena', 'Montaje y recogida', 'Permiso de playa'] },
      ],
      cta: 'Reservar este paquete',
    },
    card: { text: 'Perfect Yes in Aruba, una hora con arco de corazón, o Magical Forever, dos horas con letras iluminadas.', meta: '1 o 2 horas · Desde USD 750', cta: 'Ver los paquetes de propuesta', alt: 'Letras MARRY ME iluminadas detrás de un tipi de flores y una mesa en la playa' },
    seo: { title: 'Propuesta de matrimonio en Aruba: Perfect Yes y Magical Forever | One Happy Picnic', description: 'Dos paquetes de propuesta en la playa en Aruba: Perfect Yes in Aruba con arco de corazón por USD 750, o Magical Forever con letras iluminadas por USD 1.050. Suma un fotógrafo.' },
    h1: 'Propuesta de matrimonio en Aruba', faqTitle: 'Preguntas de propuestas',
    ctaLabel: 'Planear tu propuesta', extrasTitle: 'Agrega a tu propuesta',
    intro: 'Dos paquetes para el momento de la pregunta, cada uno con su precio a la vista. Planeamos la hora contigo por WhatsApp para que tu pareja no sepa nada hasta que te arrodilles.',
    facts: [['Perfect Yes in Aruba', '1 hora · USD 750'], ['Magical Forever', '2 horas · USD 1.050'], ['Mejor hora', 'Hora dorada'], ['Fotógrafo', 'Desde USD 300 por hora']],
    includedTitle: 'Planeado contigo, en secreto',
    includedLead: 'Los dos paquetes incluyen la planeación, el montaje y la recogida.',
    included: [
      { icon: 'heart', title: 'El montaje para la pregunta', text: 'Un arco de corazón rojo o rosado, o letras iluminadas, según el paquete.' },
      { icon: 'chat-circle-text', title: 'Planeado por WhatsApp', text: 'Planeamos todo contigo y nunca contactamos a tu pareja.' },
      { icon: 'broom', title: 'Montaje y recogida', text: 'El equipo se va antes de que lleguen y vuelve después.' },
      { icon: 'map-pin', title: 'Permiso de playa', text: 'Sacamos el permiso y te mandamos el pin de tu lugar.' },
    ],
    hero: { alt: 'Letras MARRY ME iluminadas detrás de un tipi de flores y una mesa en la playa' },
  },
  'micro-weddings': {
    slugEs: 'micro-bodas', name: 'Micro bodas', booking: 'Micro boda',
    ctaLabel: 'Pedir cotización', includedTitle: 'Lo que podemos montar para tu día', extrasTitle: 'Agrega a tu boda',
    final: { title: 'Cuéntanos tu fecha y tu lista de invitados', text: 'Micro bodas y renovaciones de votos hasta 40 invitados, con cotización por WhatsApp.' },
    card: { text: 'Una micro boda o renovación de votos en la arena hasta 40 invitados, con reverendo autorizado y fotógrafo como opciones.', meta: 'Hasta 40 invitados · Cotización', cta: 'Ver micro bodas', alt: 'Invitados en una mesa larga bajo una pérgola con luces en la playa de noche' },
    seo: { title: 'Micro bodas en la playa en Aruba | One Happy Picnic', description: 'Planea una micro boda o renovación de votos en la playa en Aruba hasta 40 invitados: ceremonia en la arena al atardecer, mesa larga, reverendo autorizado y fotógrafo como opciones.' },
    h1: 'Micro bodas en Aruba', faqTitle: 'Preguntas de micro bodas',
    intro: 'Una ceremonia en la arena al atardecer y una mesa larga para hasta 40 invitados. Suma un reverendo autorizado y un fotógrafo. Cada boda se cotiza, así que envíanos la fecha y la lista de invitados.',
    facts: [['Invitados', 'Hasta 40'], ['Mejor hora', 'Hora dorada'], ['Opciones', 'Reverendo, fotógrafo'], ['Precio', 'Cotización por WhatsApp']],
    includedLead: 'Planeamos cada boda contigo. Estas son las partes que más piden las parejas.',
    included: [
      { icon: 'heart', title: 'Ceremonia en la arena', text: 'Un arco y sillas para tus invitados, frente al mar.' },
      { icon: 'users-three', title: 'Una mesa larga', text: 'Cena para hasta 40 invitados bajo luces.' },
      { icon: 'certificate', title: 'Reverendo autorizado', text: 'Un oficiante autorizado para la ceremonia, como opción.' },
      { icon: 'camera', title: 'Un fotógrafo', text: 'Un fotógrafo profesional, desde USD 300 por hora.' },
    ],
    hero: { alt: 'Invitados sonriendo en una mesa larga bajo una pérgola con luces y hojas en la playa de noche, con dos chefs detrás' },
  },
  'group-bachelorette-picnic': {
    slugEs: 'grupos-y-despedidas', name: 'Grupos y despedidas', booking: 'Grupo o despedida',
    card: { text: 'Una mesa larga y baja para un viaje de amigas o una despedida, con cojín y plato para cada una.', meta: 'Grupos · Mesa larga', cta: 'Ver picnics de grupo', alt: 'Grupo de siete amigas bajo un arco de bambú con luces en la playa' },
    seo: { title: 'Picnics de despedida de soltera y grupos en Aruba | One Happy Picnic', description: 'Picnics privados en la playa en Aruba para despedidas de soltera, viajes de amigas y grupos familiares, con mesa larga, comida y bebidas en la arena.' },
    h1: 'Picnics de grupo y despedidas en Aruba', faqTitle: 'Preguntas de picnics de grupo',
    intro: 'Una mesa larga y baja en la arena con cojín, plato y copa para cada persona. La montamos para viajes de amigas, despedidas de soltera y reuniones familiares.',
    facts: [['Duración', '2 horas'], ['Mesa', 'Una mesa larga'], ['Personas', 'Grupos'], ['Precio', 'Cotización por WhatsApp']],
    includedTitle: 'Lo que incluye tu picnic de grupo',
    includedLead: 'Los picnics de grupo incluyen todo lo de abajo, para toda la mesa.',
    hero: { alt: 'Mesa larga con platos turquesa y camino fucsia para un grupo en la playa' },
  },
};

export const EXPERIENCES = EN_EXP.map((e) => {
  const o = ES_EXP[e.slug];
  return { ...e, ...o, card: { ...e.card, ...o.card }, hero: { ...e.hero, ...o.hero } };
});
