# Lanzamiento: cambios de la lista del 13 de diciembre

Estado de cada punto de la lista "Web de picnics de Iraly: lista de cambios y plan de lanzamiento". Los números siguen los de esa lista.

## Hecho en el sitio (EN y ES)

| # | Cambio | Dónde |
|---|---|---|
| 1 | Subtítulo nuevo del Golden Hour, sin la frase del tipi | `src/data/site.js`, `site.es.js` |
| 2 | Ficha: 2 horas, desde 2 personas, sin tope; ubicación con enlace al pin (se activa al llenar `SITE.mapPin`); precio sin "duration" | igual |
| 3 | "What's included" con la lista del chat, agrupada en 6 tarjetas | `INCLUDED` |
| 5 | Línea de tiempo de 4 pasos en todos los servicios | `FLOW` y `TIMELINES` |
| 7 | Reservas a menos de 48 horas: el formulario cambia a "Ask about availability" y el mensaje sale como consulta | `BookingSection.astro`, `main.js` |
| 8 | Cancelación: 48 horas, devolución del 75 %, retención del 25 % | FAQ y términos |
| 9 | WhatsApp obligatorio; alergias obligatorias en todos los servicios, cena incluida | formulario |
| 10 | Selector "¿Celebras algo?" con las 5 opciones; se quitó la página de cumpleaños | formulario |
| 11 | Total automático: precio × personas, o precio fijo del paquete, más extras con precio | formulario |
| 12 | Formulario de contacto con los temas nuevos (menú de la cena, propuesta, micro boda, grupo) | `Contact.astro` |
| 13 | Casilla obligatoria de términos con enlace; la aceptación va con fecha y hora en el mensaje | formulario |
| 14 | Recargo del 4 % en una línea aparte del resumen | formulario |
| 15–18 | "Seaside private chef dinner": 2 horas, desde 2, desde USD 135 por persona, chef incluido, botón "Request the menu", mesa alta como extra | servicio nuevo |
| 19–20 | Propuestas: sección "Unforgettable proposal" con Perfect Yes in Aruba (1 h, USD 750, corazón rojo o rosado) y Magical Forever (2 h, USD 1.050); el precio aparece al elegir | servicio y formulario |
| 21 | Extras por servicio; se quitaron el corazón de velas y las antorchas | `EXTRAS`, `extraKeys` |
| 22–24 | Quedan 5 servicios: Golden Hour, cena con chef, propuestas, Micro Weddings (hasta 40, reverendo y fotógrafo), Friends / Bachelor | `EXPERIENCES` |
| 25 | Botones a Google y TripAdvisor en Reseñas (aparecen al llenar `SITE.googleReviews` y `SITE.tripadvisor`) | `ReviewsPage.astro` |
| 26 | FAQ: no hay baños en la playa; no se permite torta de afuera | FAQ |

Todos los precios están en un solo lugar: `PRICES` y `price` de cada servicio en `src/data/site.js`. Un extra con precio `null` se muestra como "price on request" y el formulario avisa que se confirma por WhatsApp.

## Decisiones que tomé y hay que confirmar con Iraly

- **Precio del Golden Hour:** dejé "desde USD 99 por persona" (lo del chat). Si queda en 135, se cambia en un solo número.
- **USD 135 de la cena es por persona.** Las fuentes dicen "desde 135" sin aclarar.
- **Nombre de la cena:** usé "Seaside private chef dinner" (chat del 10 dic). En español, "Cena frente al mar con chef privado".
- **Tablas de charcutería para llevar:** la lista dice que quedan 5 servicios, así que la página salió del sitio. Si Iraly las sigue vendiendo, se devuelven desde el historial de git.
- **Friends / Bachelor y Micro Weddings** quedan con cotización, porque no hay precio.
- **Cancelación con menos de 48 horas:** puse "sin reembolso". La lista solo habla del 75 % con más de 48 horas.
- **Textos de los 4 pasos:** la lista trae los títulos, pero no el texto que se escribió en la llamada. Escribí uno provisional. Si tienes el texto del chat, se reemplaza en `FLOW` (EN) y `FLOW_ES` (ES).
- **Chef privado como extra:** antes era un extra en todos los servicios. Ahora la cena lo incluye y la lista de extras del día 10 no lo trae, así que lo quité de los demás.

## Pendiente de Iraly (no bloquea el código)

- Precios de extras: flores, tiempo extra, vino, torta, mesa alta, reverendo.
- Desglose de los dos paquetes de propuesta.
- Pin de Google Maps, enlace de reseñas de Google Business y de TripAdvisor.
- Foto nueva para About (punto 27) y video para el fondo del inicio (punto 25).
- Texto final de términos y condiciones revisado por su asesor. El que está publicado es provisional.

## Pendiente del banco (miércoles 16)

El formulario hoy arma un mensaje para WhatsApp o Instagram. El paso de pago queda listo para conectar cuando se sepa el método. Lo de "guardar la aceptación con fecha en la base de datos" (punto 13) necesita ese mismo backend; mientras tanto la fecha va dentro del mensaje.

Preguntas para la asesoría:

1. ¿Se cobra por integración (API) o con un enlace de pago que generan ustedes?
2. ¿Se cobra un depósito o el total? Si es depósito, ¿qué porcentaje recomiendan?
3. ¿Cómo funciona la retención del 25 % si el cliente cancela? ¿Se hace un reembolso parcial desde el panel?
4. ¿El 4 % aplica igual con API y con enlace? ¿Lo puede pagar el cliente como recargo?
5. ¿Hay un ambiente de pruebas para hacer pagos falsos?
6. ¿Avisan al sitio cuando un pago se confirma (webhook o correo)?
7. ¿Qué datos de la aceptación de términos necesitan para respaldar un cobro disputado?
8. ¿Quién recibe los accesos y en cuánto tiempo?

## Guía: verificar Google Business sin local

One Happy Picnic no recibe clientes en una dirección, así que se registra como **negocio de área de servicio**.

1. Entrar a business.google.com con la cuenta de Google que Iraly va a usar para el negocio.
2. Nombre: "One Happy Picnic Aruba". Categoría principal: **"Event planner"**. Secundaria: "Wedding planner".
3. Cuando pregunte si los clientes visitan una ubicación, responder **No**. Se pide una dirección para verificar, pero no se muestra en el perfil.
4. Área de servicio: Aruba (o Oranjestad, Noord y Palm Beach por separado).
5. Teléfono de WhatsApp del negocio y la web.
6. Verificación: Google elige el método. Para negocios sin local casi siempre pide un **video** grabado desde el celular, en una sola toma y sin editar:
   - Algo que muestre que está en Aruba (la calle, un letrero, la playa donde montan).
   - El equipo del negocio: el tipi, las mesas, los cojines, la decoración guardada.
   - Algo que pruebe que ella lo maneja: abrir el lugar donde guarda el equipo, un documento del negocio o el registro de la Cámara de Comercio.
7. La revisión puede tardar de unos días a un par de semanas. Si Google pide otra prueba, se graba otro video.
8. Ya verificado: subir fotos de montajes reales, horario, servicios con precio y el enlace corto para pedir reseñas. Ese enlace va en `SITE.googleReviews`.
