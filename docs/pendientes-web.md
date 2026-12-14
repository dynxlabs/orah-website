# Pendientes del sitio web (useorah.com)

> Lista viva de pendientes del **sitio público** de Orah (`orah-website`, GitHub Pages + Cloudflare).
> Los pendientes de la **app** (panel y reservas) viven en el repo de la app (`docs/pendientes-ui.md`).
>
> **Creado:** 2026-11-26 · Autor: DYNX Labs (Lyra)

---

## Abiertos

### WEB-01 · Rendimiento de la red neuronal del hero
**Observado por Arois (2026-11-26):** "se ve bien, pero la siento demasiado lenta".

- **Diagnóstico (medido):** la carga es rápida (≈16 KB en total, `DOMContentLoaded` <1 s). El costo está en la animación del canvas del hero (`assets/js/orb.js`): la esfera de red neuronal genera **~1.300 puntos** (hasta **~1.800** en pantallas grandes; fórmula `max(900, min(1800, w*h/150))`) y los recalcula/redibuja a **60 fps** (proyección 3D + aristas + señales + orden por profundidad en cada frame). Eso consume CPU y hace que el scroll y la interacción se sientan pesados.
- **Opciones propuestas (sin aplicar, a la espera de decisión de Arois):**
  - **A — Pausar fuera de viewport:** con `IntersectionObserver`, detener la animación cuando el hero sale de pantalla (al scrollear) y reanudarla al volver. **Sin impacto visual.**
  - **B — Reducir densidad y limitar fps:** bajar el tope de puntos (~1.800 → ~1.000) y cap a ~40 fps. La esfera se ve prácticamente igual y cuesta casi la mitad. **Cambio visual mínimo → requiere OK de Arois.**
- **Recomendación:** aplicar A + B.
- Estado: **pendiente** · Prioridad: normal.

### WEB-06 · Lista de espera de Aria (acceso anticipado)
**Decisión de Arois (2026-11-30):** hacerla **cuando la web esté lista** (no ahora).

- Objetivo: captar negocios interesados en Aria; los números sirven como evidencia de demanda para CORFO e inversionistas.
- Opción liviana (sin guardar datos en la web): botón "Quiero acceso anticipado a Aria" junto a la etiqueta "Próximamente" de la sección Aria, que abra un correo a `chile@useorah.com` o un WhatsApp.
- Opción con formulario propio: requiere antes la **política de privacidad de Orah publicada** en el sitio y **CAPTCHA**.
- **Actualización (2026-12-06):** la política de privacidad ya está **publicada** (WEB-08), así que ese bloqueante queda resuelto; si se hace con formulario propio, falta aún el CAPTCHA/anti-spam (ver WEB-14).
- Estado: **pendiente (diferido)** · Prioridad: normal.

### SEO-01 · Ficha de Orah para Google (datos de la organización)
**Decisión de Arois (2026-12-14):** se deja para **cuando Orah esté lista por completo**.
- Alcance: completar el JSON-LD de las portadas (logo, redes por país, datos de la empresa), revisando antes con Arois qué datos incluir y cuáles sobran.
- Estado: **pendiente (diferido)** · Prioridad: normal.

### WEB-11 · Casos de éxito
**Decisión de Arois (2026-12-06):** diferido hasta tener clientes reales.

- No inventar casos (publicidad engañosa): se publica solo con clientes reales que autoricen su testimonio, con métricas.
- Mientras tanto, el enlace de footer "Casos de éxito / Success stories / Casos de sucesso" sigue en `/#contacto`; decidir si ocultarlo o marcarlo "Próximamente".
- Estado: **pendiente (diferido)** · Prioridad: baja.

### WEB-12 · Analítica GA4 (igual que dynxlabs.com)
**Decisión de Arois (2026-12-06):** replicar el setup de dynxlabs.com; **en pausa** hasta tener el ID.

- DYNX usa GA4 activo, *privacy-first* (la librería solo carga tras aceptar el banner), `anonymize_ip`, Consent Mode vía `dynxSetAnalyticsConsent` (`assets/js/analytics.js`, ID `G-6DSE9JCQTK`).
- **Bloqueado:** falta el **Measurement ID propio de `useorah.com`** (crear un flujo de datos en Google Analytics; lo provee Arois).
- Al tenerlo: crear `orah-website/assets/js/analytics.js` (patrón DYNX, clave `orah-cookie-consent`, hook `orahSetAnalyticsConsent`), enganchar `<script src="/assets/js/analytics.js">` en todas las páginas, y pasar la política de «GA4, cuando se habilite» a **presente** (GA4 activo). Si se descarta GA4, quitar las filas `_ga`/`_ga_*` de la tabla de cookies.
- Estado: **pendiente (en pausa)** · Prioridad: normal.

### WEB-13 · Ajuste de Guías cuando Orah esté completa
**Decisión de Arois (2026-12-06):** las 2 guías publicadas se dejan como están y se ajustan más adelante.

- Revisar/ampliar el contenido de las guías 1 y 2 cuando el producto esté operativo (hoy son v1 concisas, redactadas sobre la demostración).
- Escribir las **Guías 3 (recordatorios por WhatsApp)** y **4 (Aria)** cuando esas funciones estén listas; hoy son tarjetas "Próximamente" no enlazadas en `/guias/`.
- Estado: **pendiente (diferido)** · Prioridad: normal.

### WEB-14 · Formulario de contacto en el sitio (opcional, como DYNX)
**Observado (2026-12-06):** DYNX tiene formulario de contacto (Apps Script + Google Sheets) y por eso su §7 lista "recepción de formularios"; Orah **no** tiene formulario.

- A decidir si Orah suma un formulario de contacto propio. Si se agrega: actualizar la §7 de la Política de Privacidad (proveedores) y declarar el anti-spam/CAPTCHA que use.
- Relacionado con WEB-06 (lista de espera de Aria) y WEB-12 (analítica).
- Estado: **pendiente (a decidir)** · Prioridad: baja.

---

## Hecho

### WEB-08 · Páginas legales (Privacidad + Términos) ES/EN/PT + banner de cookies
**Aprobado e implementado; definitivo (2026-12-06).** Commit `8e0501b`.

- 6 páginas en modo lectura: `/privacidad/` y `/terminos/` (ES), `/en/...` y `/pt-br/...`. Contenido **individual por idioma**, adaptado de los documentos de **DYNX Labs**. Marcadas **definitivas** (se quitó todo rastro de "borrador"; fuentes MD renombradas a `Politica_Privacidad_Orah_{ES,EN,PT}.md` y `Terminos_Uso_Orah_{ES,EN,PT}.md`).
- **Banner de cookies** (patrón DYNX) con reapertura desde el footer ("Cookies") y hook `orahSetAnalyticsConsent` (GA4 Consent Mode — ver WEB-12).
- Footer "Privacidad/Términos" conectado en las 18 páginas; `sitemap.xml` +6 URLs legales.
- §7 ajustada a lo real (sin formularios hoy; "GA4, cuando se habilite" + Search Console); §15.2 representante UE en redacción condicional.

### WEB-09 · Sección Guías (hub + 2 guías) ES/EN/PT
**Aprobado e implementado (2026-12-06).** Mockup `docs/mockup-guias.html` aprobado → commit `05408a5`.

- Hub `/guias/` (+ `/en/guias/`, `/pt-br/guias/`) reutilizando el componente de tarjetas `prd-detail-grid`; guías 3 y 4 marcadas "Próximamente" (no enlazadas).
- 2 guías en modo lectura (mismo estándar que las legales): "Configura tus servicios y horarios" y "Tu página de reservas en minutos", en los 3 idiomas. Contenido **v1 conciso** (ajuste futuro en WEB-13).
- Footer "Guías" conectado por idioma en las 27 páginas; `sitemap.xml` +9 URLs (total 27). Fix de subrayado en tarjetas-enlace (estilo inline en el hub).
- Verificado en local (claro/oscuro, desktop/móvil, EN). Las guías aclaran que la versión actual es demostración.

### WEB-10 · Centro de ayuda (`/ayuda/`) ES/EN/PT
**Aprobado e implementado (2026-12-09).** Mockup híbrido (referencias dadas por Arois: help.openai.com + support.claude.com) aprobado → implementado.

- Página `/ayuda/` (+ `/en/ayuda/`, `/pt-br/ayuda/`): hero con **buscador en vivo** (filtra colecciones y FAQ; atajo Ctrl/⌘ K), **sidebar de temas** con scrollspy, grid de **Colecciones** (6 tarjetas con ícono tintado), **FAQ** en acordeón animado, **Cómo contratar** (3 pasos) y **Soporte** (WhatsApp real + panel). Reutiliza el chrome real y los tokens del sitio.
- Pulido "Emil Kowalski": `:active`, acordeón animado + marcador que rota, curva `--ease-out`, `prefers-reduced-motion`, scroll suave + scrollspy, atajo según plataforma, hover del ícono. El filtro del buscador queda **instantáneo a propósito** (alta frecuencia).
- Funciones no listas (recordatorios, pagos, Aria) en presente + "Próximamente"; **Aria** en negrita+turquesa; **DYNX Labs** enlazado; sin inventar correo de soporte (usa el WhatsApp del sitio).
- Footer "Centro de ayuda / Help center / Central de ajuda" conectado a `/ayuda/` por idioma en las 30 páginas; `sitemap.xml` +3 URLs (total 30).
- Verificado en local los 3 idiomas (claro/oscuro, móvil sin desbordamiento), 0 errores de consola.

### WEB-07 · Publicación trilingüe (ES/EN/PT-BR), sin noindex y sitemap
**Implementado (2026-12-01).**

- **Español real** desde los mockups aprobados: `site.css` (bloque global de legibilidad, Aria, "Próximamente", polish y hover), `site.js` (Aria resaltada en menú/buscador/demo; menú Rubros = 2 páginas reales; notas "próximamente"; demo de belleza por `html[data-demo="belleza"]`), landing con el hub de rubros, `/producto/` con 6 pestañas, y las páginas `/rubros/clinicas-dentales/` y `/rubros/belleza-estetica/`.
- **Inglés `/en/`** y **portugués `/pt-br/`**: cada idioma con sus propias páginas (4 c/u) y su `site.<lang>.js`. Traducción por nodo de texto completo; demo localizada (USD/EE.UU. en inglés, BRL/Brasil en portugués). Generadas con un verificador automático que bloquea cualquier español sin traducir: inglés quedó en 0 fugas reales.
- **hreflang** en las 12 páginas (es/en/pt-br + `x-default`=ES) y **selector de idioma** por página; **`sitemap.xml`** con el formato de dynxlabs.com (una URL por idioma con sus alternativas); `robots.txt` con la línea de Sitemap.
- **`noindex` quitado** de las 12 páginas: el sitio queda indexable.
- Verificado a ojo y por DOM: idioma, canónica, hreflang=4, noindex off, selector y demo correctos en los 3 idiomas; 0 errores de consola.
- **Nota:** las traducciones EN/PT son propias (sin revisión nativa aún); conviene una revisión antes de promocionarlas fuerte. Las páginas `/en/` y `/pt-br/` conservan los slugs `producto`/`rubros/...` para mantener estructura idéntica.


### WEB-02 · Página pública `/producto/` con Aria multicanal
**Aprobado e implementado (2026-11-27).**

- Mockup `docs/mockup-producto.html` aprobado por Arois → implementado en `producto/index.html` (se sirve en `useorah.com/producto/`).
- Posicionamiento multicanal: hero "**Tu cliente escribe; Orah agenda.**", sección **Aria** (en desarrollo) con 6 canales activables, **Disponible hoy** (6 capacidades con estado real), **Próximamente** (multi-sucursal, recordatorios WhatsApp, pagos y señas), CTA y footer.
- Reutiliza `site.css` (`prd-*`) y Figtree; tema claro/oscuro con la clave `orah-theme` (igual que la landing); showcase interactivo de 4 vistas; **DYNX Labs** enlazado. Mantiene `noindex` temporal (quitar al publicar).
- Revisado a ojo en local (claro/oscuro/móvil), sin errores de consola ni recortes.
- **Publicado:** `useorah.com/producto/` en vivo (commit `a535214`).
- Detalle en `BITACORA.md` (entrada 2026-11-27).

### WEB-03 · Mega-menú estándar en todas las páginas
**Decisión de Arois (2026-11-27):** el mega-menú de la landing es la **cabecera estándar** de todas las páginas que creemos, **idéntico**.

- Implementado en `/producto/` (reemplaza su header propio por el mega-menú + `site.js`).
- Enlaces del menú actualizados en todo el sitio (`site.js`): a raíz (`/#sección`) para que naveguen desde cualquier página; las entradas de "Producto" llevan a `/producto/`.
- **Regla para páginas nuevas:** usar este mismo header (mega-menú + `site.js`), no un header propio.
- Detalle en `BITACORA.md` (entrada 2026-11-27).

### WEB-04 · Previews de Recordatorios por WhatsApp y Pagos y señas en el showcase de la landing
**Aprobado e implementado (2026-11-27).** Mockup: `docs/mockup-previews-landing.html`.

- El showcase de la landing pasa de 4 a **6 pestañas** (+ Recordatorios, + Pagos); ambas marcadas "función en desarrollo".
- **Recordatorios:** iPhone con marco Glaciar y Dynamic Island, interfaz **WhatsApp iOS 2026 (Liquid Glass)**, batería 79% y **hora real del visitante** (los mensajes, 8 y 7 min antes).
- **Pagos y señas:** checkout al nivel de la reserva (`prd-bk`) con SVG oficiales de Visa, Mastercard y American Express (`assets/brands/`, revisados sin scripts).
- Referencias a `site.css`/`site.js` versionadas (`?v=20261127b`) para que HTML, CSS y JS nuevos lleguen juntos.

### WEB-05 · Hero con el orbe de DYNX Labs y cabecera con toggles
**Aprobado e implementado (2026-11-28).** Mockup: `docs/mockup-hero-orbe.html`.

- **Orbe = copia exacta del de dynxlabs.com** (`hero-orb.js`): misma geometría, densidad, animación y forma de dibujar; solo cambia el color (paleta de Orah). Se ve la mitad, centrado en el borde derecho; hero de 760 px como DYNX (mismo tamaño de orbe). Modo claro en petróleo más profundo; difuminado central y el de la izquierda del hero en `#4FB3BF` (color de "rah" del logo). Sin interacción con el cursor (como DYNX).
- **Texto del hero** con los tamaños de DYNX (titular 44–100 px, bajada 17–21 px, botones 15 px) y titulares del carrusel en **3 líneas** (las dos negritas unidas).
- **Cabecera (landing y /producto/):** idioma = toggle **ES · PT · EN** (estilo del interruptor; en oscuro, riel petróleo) y tema = **interruptor** (reutiliza el `.sw` de la reserva pública).
- **Decidido (2026-11-28):** en móvil el orbe se mantiene como en DYNX (el texto pasa sobre él); Arois descartó atenuarlo o moverlo. Pendiente: `/en/` y `/pt-br/` aún no existen.


---

## Actualizaciones

### 2026-12-11 — Rediseño de Centro de ayuda y Guías (Editorial) — Hecho
- **WEB-10 (Centro de ayuda)** y **WEB-09 (Guías)**, ya publicadas, se **rediseñaron** con mockups aprobados por Arois: Centro de ayuda con hero de 2 columnas + mini-simulación de **Aria** reservando por WhatsApp; Guías con dirección **Editorial** (destacada + "La serie" + lista). Implementado ES/EN/PT (`scratchpad/build_pages.py`), `site.css` con recorte **"peek"** del teléfono, `?v=20261211` en las 36 páginas, sitemap `lastmod` 2026-12-11 en las 6 URLs. Verificado en local claro/oscuro/móvil. Detalle en `BITACORA.md` (2026-12-11).
- **WEB-13** sigue abierto: ampliar contenido de las guías 1 y 2 y escribir las guías 3 y 4 cuando esas funciones estén listas.

### 2026-12-11 — Tabla «Comparar planes» — Hecho
- Nueva sección `#comparar` en la home (ES/EN/PT), tras mockup aprobado por Arois: los 5 planes lado a lado con el estilo de Precios, relleno continuo por columna, toggle Mensual/Anual y selector de plan en móvil. Menú Precios → «Comparar planes» restaurado hacia `/#comparar`. Detalle en `BITACORA.md` (2026-12-11).

### 2026-12-12 — Menú del header corregido (móvil + Precios) — Hecho
- Menú móvil a pantalla completa, con el fondo bloqueado y cierre al tocar un enlace. En Precios se quitaron los duplicados: queda Ver planes · Comparar planes / ¿Dudas? → Preguntas frecuentes. Detalle en `BITACORA.md` (2026-12-12).

### 2026-12-13 — Menú: Precios sin FAQ y enlaces de apoyo separados en móvil — Hecho
- Precios queda «Ver planes · Comparar planes». En móvil, el enlace de apoyo de cada sección va separado, con su pregunta encima (como en escritorio). Detalle en `BITACORA.md` (2026-12-13).

### 2026-12-13 — SEO: títulos, descripciones, datos estructurados y «orah.app» — Hecho
- Portadas ES/EN/PT con título y descripción por categoría (solo funciones disponibles), JSON-LD (Organization + WebSite + SoftwareApplication) y «app.useorah.com» en la maqueta de 12 páginas. Pendiente fuera del código: Google Search Console y perfiles externos (LinkedIn, Product Hunt, G2/Capterra). Detalle en `BITACORA.md` (2026-12-13).
- Publicado y validado con la prueba de resultados enriquecidos de Google (1 elemento válido). Se quitó `priceSpecification` (Google no lo reconocía). `aggregateRating` queda pendiente hasta tener reseñas reales.

### 2026-12-14 — «Comparar planes» con vista previa desplegable — Hecho
- La comparación de la home se muestra recortada, con desvanecido y el botón «Ver comparación completa». La celda vacía de la tabla ahora dice «Qué incluye cada plan · 15 características». Detalle en `BITACORA.md` (2026-12-14).

### 2026-12-14 — Ruta de navegación, WhatsApp EN/PT, contacto por país y columna legal — Hecho
- BreadcrumbList en 15 páginas más y corrección de los datos de Rubros EN/PT. Mensajes de WhatsApp traducidos. Pie de página: Instagram y «Contacto» según el país (11 países), columna «Términos y políticas» como dynxlabs.com con Contacto y FAQ. Enlaces de las páginas 404 corregidos. Detalle en `BITACORA.md` (2026-12-14).
