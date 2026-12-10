# Cim i Gra — projecte web Pj1

Lloc web estàtic de Cim i Gra, una marca de torrefacció i venda de cafè d'especialitat situada a Reus. La interfície es presenta com la web comercial de la marca; les dades de negoci i els perfils formen part del cas acadèmic i s'expliquen a la política de privadesa i a aquesta documentació interna.

## Web publicada i còpia local

La versió pública del projecte està allotjada a **GitHub Pages**: <https://hgardev.github.io/cim-i-gra/>.

També pots consultar la còpia local obrint `index.html` amb un navegador. Les pàgines secundàries són dins de `html/`; la pàgina d’inici es manté a l’arrel perquè GitHub Pages la detecti automàticament. No cal instal·lar dependències ni executar un servidor per consultar les pàgines. El mapa de «On trobar-nos» (Leaflet/OpenStreetMap), les tipografies de Google Fonts i la miniatura del vídeo de «Nosaltres» necessiten connexió a Internet; la resta dels recursos visuals són locals.

## Estructura

- `index.html`: pàgina d’inici a l’arrel del projecte (necessària perquè GitHub Pages la serveixi com a portada).
- `html/`: les altres sis pàgines HTML del lloc.
- `html/cafes.html`: catàleg de nou cafès, filtres i ordenació amb JavaScript.
- `html/torrat.html`: explicació del procés de torrat.
- `html/nosaltres.html`: història, valors i tres perfils de l'equip amb retrats locals.
- `html/punts.html`: establiments col·laboradors i mapa interactiu d'OpenStreetMap.
- `html/contacte.html`: dades de contacte i formulari amb validació al navegador.
- `html/privacitat.html`: política de privadesa i avís acadèmic.
- `css/`: fulls d'estil modulars compartits i adaptació responsive.
- `js/site.js`: menú mòbil, filtres/ordenació del catàleg, validació del formulari i mapa de «On trobar-nos».
- `img/`: fotografies, recursos gràfics locals i la icona SVG del lloc (`favicon.svg`).
- `docs/`: fitxa del projecte, guions de presentació i llista de validació.
- `robots.txt`: instruccions de rastreig per als robots dels cercadors; no és una pàgina visible del web.

## Estat funcional

La navegació, el menú mòbil i els filtres/ordenació del catàleg funcionen al navegador. El formulari valida els camps, però no envia ni desa missatges perquè el projecte no disposa d'un servidor ni d'un servei de formularis connectat. El mapa es mostra a «On trobar-nos». La implementació del carro de compra queda per a una fase posterior i no s'ha modificat en aquesta revisió.

## Metadades i dades estructurades

Totes les pàgines tenen `title` i `description` propis i etiquetes Open Graph completes (`og:type`, `og:title`, `og:description`, `og:image` amb `og:image:width`, `og:image:height` i `og:image:alt`). La imatge de compartició (`img/og-image.png`, 1200×630 px) es basa en el logotip de la marca (`img/logo-cg.png`), compost sobre un fons amb la paleta de colors del lloc.

`html/cafes.html` incorpora dades estructurades Schema.org (`Product` i `Offer`) a cada targeta del catàleg. `html/punts.html` també incorpora microdades Schema.org a cada punt de venda: l'obrador i la «Granet Botiga» són `Store` (la botiga és, a propòsit, el punt pensat per connectar-hi en el futur un ERP, en una altra activitat), i «La Plaça Cafè» és `CafeOrCoffeeShop`. Cada targeta inclou `name`, `address` (`PostalAddress`), `telephone`, `openingHours` i `url`.

## Recursos

Les fotografies de Marc, Júlia i Laia són fitxers locals (`img/marc.png`, `img/julia.png` i `img/laia.png`) utilitzats als perfils de l'equip. El logotip (`img/logo-cg.png`) i la imatge de compartició (`img/og-image.png`) també són fitxers locals. Les tipografies de Google Fonts, la biblioteca Leaflet, les imatges cartogràfiques d'OpenStreetMap i la miniatura del vídeo de YouTube necessiten connexió; la resta de fotografies del catàleg i de les seccions són locals.

## Protecció de dades

El formulari de contacte no envia ni desa dades perquè no hi ha servidor ni servei connectat. El lloc no utilitza galetes pròpies de seguiment ni analítica, per això no hi ha banner de consentiment. El lloc està allotjat a GitHub Pages i carrega recursos externs de Google Fonts, unpkg/Leaflet, OpenStreetMap France i YouTube; la política de privadesa descriu aquestes comunicacions tècniques.

## Estat del lliurament

La navegació, els filtres, l'ordenació, el menú mòbil, el formulari i la visualització responsive s'han comprovat manualment (detall a `docs/VALIDACIO.md`). El prototip visual és l'esbós fet a Excalidraw, desat a `docs/Cim_i_Gra—Esbos_de_la_web.pdf`. No s'ha utilitzat un tauler de planificació extern (Trello o equivalent); el seguiment de tasques es porta directament a la taula de `docs/PROJECTE.md`. El projecte està publicat a GitHub Pages (<https://hgardev.github.io/cim-i-gra/>) i també s'entrega com a còpia de fitxers (ZIP) acompanyada del vídeo explicatiu.
