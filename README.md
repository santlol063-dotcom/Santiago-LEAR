# Impresos LEAR — website

Marketing website for **Impresos LEAR, S.A. de C.V.**, a folding-carton and cardboard packaging manufacturer in Iztapalapa, Mexico City. Its job is to get businesses to **request a quote, send a WhatsApp or call**.

- Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com). The output is plain static HTML: no server and no database. Hosting is free.
- All visible text is in Spanish (Mexico).
- Lighthouse (mobile, Dec 2026): **100 / 100 / 100 / 100** (Performance, Accessibility, Best Practices, SEO) on every main page.

---

## 1. The files you will actually edit

| What you want to change | File |
|---|---|
| Phone, WhatsApp, email, hours, address, Google Analytics ID, website address | `src/data/negocio.json` |
| Products (add / edit / remove) | `src/data/productos.json` + photo in `src/assets/productos/` |
| FAQ questions and answers | `src/data/preguntas.json` |
| Privacy notice text | `src/pages/aviso-de-privacidad.astro` |
| "Nosotros" (About) text | `src/pages/nosotros.astro` |

These are plain text files. Open them in any editor (VS Code, or even the GitHub website), change the text between the quotes, save, and redeploy. **Keep the quotes and commas exactly as they are**: a missing comma breaks the build, and the error message tells you the line number.

### Change phone, WhatsApp, email or hours
Edit `src/data/negocio.json`:
- `telefono`: how the number is displayed (`"55 5443 4790"`).
- `telefonoLink`: the same number in international format with no spaces (`"+525554434790"`). This is what the "call" buttons dial.
- `whatsapp`: country code + number, digits only (`"525554434790"`). Every WhatsApp button uses it.
- `whatsappMensaje`: the message pre-filled when someone taps WhatsApp.
- `correo`: the sales email shown on the site. `correoDiseno`: the prepress/design email for large files.
- `horario.dias` / `horario.texto`: hours as displayed. `horario.diasSchema`: the same days for Google, e.g. `["Monday","Tuesday","Wednesday","Thursday","Friday"]`.

### Add a product
1. Put the photo in `src/assets/productos/`, e.g. `cajas-chocolates.jpg`. JPG or PNG, at least 1200 px wide, ideally on a white background. The site converts and resizes it automatically.
2. Open `src/data/productos.json`, copy an existing product block (from `{` to `},`) and paste it below.
3. Change the fields:
   - `id`: the web address of the product, lowercase with hyphens, no accents (`"cajas-para-chocolates"` → `/productos/cajas-para-chocolates/`). Must be unique.
   - `nombre`, `resumen` (one line for the card), `descripcion` (the full text), `alt` (a description of the photo, for blind users and Google).
   - `categoria`: one of the `id`s listed at the top of the file (`cajas-plegadizas`, `fajillas`, `exhibidores`, `tableros`, `bolsas`).
   - `imagen`: the exact file name of the photo. `galeria`: extra photos, e.g. `["foto2.jpg", "foto3.jpg"]` or `[]`.
   - `destacado`: `true` shows it on the home page (the first 6 are shown).
   - `usos`, `materiales`, `acabados`: lists of short texts.
4. Redeploy. The product automatically gets its card, its own page, a filter, a sitemap entry and an option in the quote form.

To remove a product, delete its block. Watch the commas between blocks.

---

## 2. Run it on your computer (optional)

Requires [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. Changes appear as you save. Run `npm run build` to produce the final site in the `dist/` folder.

---

## 3. Put it online (Netlify, free)

**Option A: Git (recommended, automatic updates)**
1. Create a free account at [github.com](https://github.com) and a new **private** repository. Upload this project folder to it (GitHub Desktop is the easiest way).
2. Create a free account at [netlify.com](https://netlify.com) → **Add new site → Import an existing project → GitHub** → pick the repository. Netlify reads `netlify.toml`, so just click **Deploy**.
3. From then on, every change saved to GitHub goes live in about a minute.

**Option B: drag and drop (no GitHub)**
1. Run `npm run build` (or use the `dist` folder provided).
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist` folder in.
3. For each update, build again and drag the new `dist` folder onto the site's **Deploys** page.

### Connect the quote form (Netlify Forms)
The form already has everything Netlify needs.
1. In Netlify: **Site configuration → Forms → Enable form detection**, then redeploy once.
2. **Forms → Form notifications → Add notification → Email notification** → event "New form submission", form `cotizacion`, email **ventas@impresoslear.com**.
3. Send a test quote from the live site and confirm the email arrives. Submissions are also listed under **Forms** in Netlify.
4. Spam is filtered with a hidden "honeypot" field. Netlify's free plan has monthly limits on submissions and uploaded files, so check them under your plan. Customers are told to send files over 8 MB to `diseno@impresoslear.com`.

### Connect a custom domain
1. Buy or recover the domain. The company emails use **impresoslear.com**, so someone probably already pays for it: find out who manages it before buying another.
2. Netlify: **Domain management → Add a domain** → follow the DNS instructions (point the domain to Netlify, or move DNS to Netlify). HTTPS is automatic.
   - ⚠️ If the domain also handles your email, **do not delete the existing MX records**, or email will stop working.
3. Update `sitioUrl` in `src/data/negocio.json` to the real address (e.g. `https://www.impresoslear.com`) and redeploy. This fixes the sitemap, canonical links and WhatsApp previews.

---

## 4. Analytics (Google Analytics 4)

1. At [analytics.google.com](https://analytics.google.com) create a property → **Web data stream** → copy the Measurement ID (`G-XXXXXXX`).
2. Paste it into `ga4` in `src/data/negocio.json` and redeploy. GA stays off while the placeholder `G-XXXXXXXXXX` is there.
3. Events already sent by the site:

| Event | When |
|---|---|
| `whatsapp_click` | any WhatsApp button (parameter `ubicacion` says which one) |
| `phone_click` | any call button/link |
| `quote_form_submit` | the quote form is submitted with valid data |
| `generate_lead` | the thank-you page `/gracias/` loads (the main conversion) |

4. In GA4 → **Admin → Events**, mark `generate_lead`, `whatsapp_click` and `phone_click` as **Key events** (conversions). The same events can later be imported into Google Ads.

---

## 5. Placeholders still to fill in

Search the project for `[` to find them all.

| Placeholder | Where | Notes |
|---|---|---|
| `[DÍAS POR CONFIRMAR]` (business days) | `negocio.json` → `horario.dias` and `horario.diasSchema` | Hours 8:00–17:00 are confirmed; the days are not |
| WhatsApp number not verified | `negocio.json` → `whatsapp`, `whatsappConfirmado` | Currently 55 5443 4790. **Test it**: if it has no WhatsApp, visitors see an error |
| `[TIEMPO DE ENTREGA TÍPICO POR CONFIRMAR]` | `preguntas.json` | Typical lead time |
| `[ENVÍOS Y ZONAS DE ENTREGA POR CONFIRMAR]` | `preguntas.json` | Do you deliver? Where? |
| `[HISTORIA DE LA FAMILIA POR CONFIRMAR]` | `src/pages/nosotros.astro` | Short family story |
| `[FECHA DE PUBLICACIÓN POR CONFIRMAR]` | `src/pages/aviso-de-privacidad.astro` | Date the privacy notice is published |
| Google Analytics ID `G-XXXXXXXXXX` | `negocio.json` → `ga4` | See section 4 |
| Website address `impresoslear.netlify.app` | `negocio.json` → `sitioUrl` | Replace once the real domain is connected |
| Map coordinates (`geo`) | `negocio.json` → `geo` | Optional. Copy them from the Google Business Profile once it exists |
| Max print format "72 × 103 cm" | `negocio.json` → `formatoMaximo` | The equipment list in the company CV says 0.72 × 1.02 m. Confirm which is right |

### Please have the owner review
- **Privacy notice** (`/aviso-de-privacidad/`). It is a standard template written for Mexico's data-protection law (LFPDPPP), and it uses `direccion@impresoslear.com` as the privacy contact. A lawyer or the owner should review it before launch.
- **Client names** on the home page are shown with permission (company names only, never contact people). One client in the original CV is an individual, not a company, and was left out on purpose.
- Product photos show client brands (Raid, Kinetic Sand, Sharpie, etc.) as **past work**, with permission confirmed by the owner.

---

## 6. Google Business Profile checklist (major source of local leads)

The name, address and phone (**NAP**) must match the website **exactly**:

> **Impresos LEAR**
> Calle Morelos 555-A, Col. El Vergel, Alcaldía Iztapalapa, 09880 Ciudad de México, CDMX
> 55 5443 4790

1. Go to [google.com/business](https://www.google.com/business) with a company Google account and search for "Impresos LEAR". **Claim** it if it already exists; otherwise create it.
2. Primary category: **Fabricante de cajas de cartón** (or the closest match). Add secondary categories such as *Imprenta*, *Proveedor de empaques*, *Fabricante de envases*.
3. Fill in hours (the same as the website), website URL, phone, and a description that mentions cajas plegadizas, empaques de cartón, CDMX and Iztapalapa.
4. Verify the business (postcard, phone or video, whatever Google offers).
5. Upload photos: facade (the `fachada-*` photos), plant, machinery and products. Add new ones every month.
6. Add your products and services (the same names as the website catalog).
7. Turn on messaging, and add the WhatsApp link once it is verified.
8. Ask satisfied clients for **reviews**, and reply to every review.
9. Once verified, copy the map coordinates into `negocio.json → geo`.

---

## 7. Project map (for developers)

```
src/
  data/            negocio.json, productos.json, preguntas.json   ← content
  assets/          productos/, planta/, marca/                    ← photos (optimized at build)
  components/      Header, Footer, TarjetaProducto, Lightbox, CtaFinal, Migas (breadcrumbs), Icono …
  layouts/Base.astro   <head>, SEO, Open Graph, LocalBusiness JSON-LD, GA4, click tracking
  pages/           index, productos/, productos/[id], cotizacion, gracias, contacto,
                   nosotros, preguntas-frecuentes, aviso-de-privacidad, 404, robots.txt
  lib/sitio.ts     helpers (WhatsApp/phone/map links, image lookup)
assets-source/     original PDFs and photos (NOT part of the website build)
netlify.toml       build + cache headers
```

- SEO: per-page titles and descriptions, canonical URLs, `sitemap-index.xml`, `robots.txt`, Open Graph image (`public/og-impresos-lear.jpg`), `lang="es-MX"`, JSON-LD (`LocalBusiness` on every page, `Product` on product pages, `FAQPage`, `BreadcrumbList`).
- Images are converted to AVIF/WebP in several sizes and lazy-loaded below the fold. Originals stay out of `dist/`.
- Personal data was removed from the photos: location metadata stripped, and the delivery truck's license plate pixelated.
