# Informe de validació i comprovacions — Cim i Gra

Aquest document recull les comprovacions i revisions documentades per a la versió actual del projecte. Distingeix les comprovacions registrades durant el desenvolupament de les limitacions funcionals pròpies del prototip.

## 1. Validació del codi

Durant el desenvolupament s'ha documentat la validació de les pàgines HTML amb el [Nu HTML Checker](https://validator.w3.org/nu/) i dels estils amb el [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/). Les incidències detectades es van corregir i es van tornar a revisar segons el registre de treball del projecte.

## 2. Estructura i recursos

| Comprovació | Resultat documentat |
|---|---|
| Navegació entre les pàgines des de `index.html` | Revisada |
| Rutes locals d'enllaços, imatges, CSS, scripts i favicon després de reorganitzar carpetes | Revisades; no es van detectar rutes locals trencades en la comprovació registrada |
| Càrrega de les imatges locals | Revisada |
| Ubicació de `index.html` a l'arrel per a GitHub Pages | Correcta |
| Ubicació de les sis pàgines secundàries a `html/` | Correcta |
| Referències als cinc mòduls CSS | Actualitzades |

## 3. Interaccions

| Element | Estat i limitació |
|---|---|
| Navegació i menú mòbil | Implementats i revisats manualment |
| Filtres del catàleg | Implementats i revisats |
| Ordenació per nom i preu | Implementada i revisada |
| Formulari de contacte | Valida els camps al navegador; no envia ni desa missatges |
| Mapa de «On trobar-nos» | Implementat amb Leaflet i OpenStreetMap; necessita connexió a Internet |

## 4. Responsive i accessibilitat

Durant la revisió es van comprovar les pàgines principals en amplades de mòbil, tauleta i ordinador, així com la navegació amb teclat, el focus visible, els textos alternatius de les imatges informatives, les etiquetes dels camps i la jerarquia d'encapçalaments.

El codi incorpora elements semàntics HTML5, enllaç per saltar al contingut principal i atributs d'accessibilitat com `aria-label`, `aria-current`, `aria-controls` i `aria-expanded` en els elements corresponents.

## 5. Metadades i dades estructurades

- Les pàgines disposen de títols i descripcions pròpies.
- S'han incorporat metadades Open Graph i la imatge `img/og-image.png` (1200 × 630 px).
- El catàleg conté dades estructurades Schema.org de tipus `Product` i `Offer`.
- La pàgina de punts de venda utilitza microdades `Store` i `CafeOrCoffeeShop`.

## 6. Canvis recents incorporats a la versió actual

- Reorganització del projecte: `index.html` a l'arrel i les sis pàgines secundàries a `html/`.
- Trasllat de `favicon.svg` a `img/` i actualització de les referències.
- Separació dels estils en cinc mòduls CSS: `base.css`, `layout.css`, `pages.css`, `footer.css` i `responsive.css`.
- Neteja de regles CSS no utilitzades i consolidació de regles duplicades. En la revisió registrada, `pages.css` va passar de 941 a 866 línies i `responsive.css` de 508 a 487; `layout.css` de 268 a 267. `base.css` i `footer.css` es van mantenir sense canvis.
- Actualització de les metadades Open Graph i creació de `img/og-image.png`.
- Incorporació de retrats locals als perfils de la pàgina «Nosaltres».
- Ajustos visuals a les etiquetes del catàleg, titulars i blocs de contingut.
- Centralització del mapa a «On trobar-nos», sense duplicar-lo a «Contacte».
- Incorporació de dades estructurades als productes i als establiments.
- Actualització de la política de privadesa per explicar el caràcter acadèmic, el funcionament del formulari i els recursos externs.

## 7. Limitacions conegudes

- El formulari no disposa de backend: la validació és local i no es transmeten dades.
- No hi ha funcionalitat de compra ni passarel·la de pagament.
- El mapa, les tipografies externes i la miniatura de YouTube depenen de connexió.
- Els establiments, productes, preus i perfils formen part del cas fictici.
- El vídeo explicatiu final té una durada aproximada de 10 minuts.

## 8. Publicació i lliurament

- **Web:** https://hgardev.github.io/cim-i-gra/
- **Repositori:** https://github.com/hgardev/cim-i-gra
- **Presentació:** vídeo explicatiu adjunt al lliurament.

El prototip visual es conserva a `docs/Cim_i_Gra—Esbos_de_la_web.pdf`. No s'ha utilitzat un tauler extern de planificació; el seguiment de tasques s'ha fet amb la taula de `docs/PROJECTE.md` i l'historial del repositori.
