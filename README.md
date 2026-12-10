# Cim i Gra — Projecte web

Lloc web estàtic de **Cim i Gra**, una marca fictícia de torrefacció i venda de cafè d'especialitat situada a Reus. El projecte s'ha desenvolupat com a exercici acadèmic. La interfície adopta l'estil d'una web comercial, però les dades del negoci, els establiments, els productes i els perfils són contingut creat per al cas pràctic.

## Web publicada i repositori

- **Web publicada:** https://hgardev.github.io/cim-i-gra/
- **Repositori:** https://github.com/hgardev/cim-i-gra
- **Vídeo de presentació:** vídeo explicatiu adjunt al lliurament (durada aproximada: 10 minuts).

La portada `index.html` és a l'arrel perquè GitHub Pages la pugui servir directament. Les altres sis pàgines es troben a `html/`. També es pot consultar el projecte localment obrint `index.html` amb un navegador. No cal instal·lar dependències ni executar un servidor per navegar per les pàgines estàtiques.

## Estructura del projecte

- `index.html`: pàgina d'inici.
- `html/cafes.html`: catàleg de nou cafès, filtres i ordenació.
- `html/torrat.html`: explicació del procés de torrat.
- `html/nosaltres.html`: història, valors i perfils de l'equip.
- `html/punts.html`: establiments col·laboradors ficticis i mapa.
- `html/contacte.html`: informació de contacte i formulari amb validació al navegador.
- `html/privacitat.html`: política de privadesa i informació del context acadèmic.
- `css/`: fulls d'estil modulars (`base.css`, `layout.css`, `pages.css`, `footer.css` i `responsive.css`).
- `js/site.js`: interaccions del menú mòbil, catàleg, formulari i mapa.
- `img/`: fotografies, logotip, imatge Open Graph i `favicon.svg`.
- `docs/`: fitxa del projecte, informe de validació i esbós de la web.

Les pàgines enllacen directament els cinc mòduls CSS. `style.css` no forma part de l'estructura actual del projecte.

## Funcionalitats

- Navegació comuna entre les set pàgines i menú desplegable per a pantalles petites.
- Catàleg amb filtres per origen i perfil, i ordenació per nom i preu.
- Mapa interactiu a «On trobar-nos», implementat amb Leaflet i cartografia d'OpenStreetMap.
- Formulari de contacte amb camps obligatoris i validació al navegador. **No envia ni desa missatges**, perquè no hi ha cap servidor ni servei de formularis connectat.
- Disseny adaptable a diferents amplades de pantalla.

## Metadades i dades estructurades

Les pàgines disposen de títols i descripcions propis, metadades de viewport i etiquetes Open Graph. La imatge de compartició és `img/og-image.png` (1200 × 630 px).

El catàleg de `html/cafes.html` incorpora dades estructurades Schema.org de tipus `Product` i `Offer`. La pàgina `html/punts.html` incorpora microdades per als establiments: `Store` per a l'obrador i Granet Botiga, i `CafeOrCoffeeShop` per a La Plaça Cafè.

## Recursos externs i privadesa

Alguns elements necessiten connexió a Internet: Google Fonts, Leaflet carregat des d'un CDN, les capes cartogràfiques d'OpenStreetMap i la miniatura del vídeo de YouTube de la pàgina «Nosaltres». La resta d'imatges principals són recursos locals.

El lloc no incorpora analítica pròpia ni galetes pròpies de seguiment. El formulari no transmet dades. La política de privadesa descriu el caràcter acadèmic del projecte i els serveis externs utilitzats.

## Documentació

- `docs/PROJECTE.md`: objectius, continguts, decisions de disseny i implementació, planificació i publicació.
- `docs/VALIDACIO.md`: comprovacions i canvis recollits durant la revisió del projecte.
- `docs/Cim_i_Gra—Esbos_de_la_web.pdf`: esbós visual del projecte.

