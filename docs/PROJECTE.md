# Fitxa del projecte — Cim i Gra

## 1. Contextualització

**Nom:** Cim i Gra  
**Activitat:** torrefacció i venda de cafè d'especialitat.  
**Ubicació del cas pràctic:** Reus, Baix Camp.  
**Tipus de client:** petit obrador independent que selecciona cafès d'origen i els torra en lots petits.

Cim i Gra és la marca del cas pràctic acadèmic. La interfície pública s'ha redactat amb to comercial i presenta la marca, el procés de treball, la selecció de cafès i les vies de contacte com ho faria el web d'una torrefactora real. Les dades de negoci i els perfils són dades de projecte i no s'han de confondre amb informació comercial verificada.

### Objectiu i públic destinatari

L'objectiu principal és donar a conèixer la torrefactora i els seus productes. El públic destinatari són persones adultes interessades en el cafè, en els diferents orígens i en mètodes de preparació a casa, així com cafeteries i petits comerços.

### Continguts i navegació

- **Inici:** presentació de la marca, cafès destacats i accés al procés de torrat.
- **Els cafès:** catàleg de nou cafès amb origen, notes de tast, format i preu. Els filtres permeten seleccionar l'origen i el perfil; l'ordenació permet canviar el criteri de consulta.
- **El torrat:** explicació de les fases de treball del gra.
- **Nosaltres:** història fictícia, valors i equip.
- **On trobar-nos:** establiments ficticis del Baix Camp.
- **Contacte:** formulari de consulta.
- **Política de privadesa:** informació sobre el tractament de dades en un hipotètic servei real.

La navegació principal és comuna a totes les pàgines i el peu de pàgina inclou accessos a les seccions més importants i a la política de privadesa.

## 2. Decisions de disseny i prototipat

La identitat visual combina tons foscos de cafè, crema, oliva i caramel. S'utilitza una tipografia serif als títols per donar personalitat editorial i una tipografia sans serif als textos per facilitar-ne la lectura.

La pàgina d'inici utilitza una imatge gran amb text superposat. Les pàgines interiors comparteixen una capçalera fosca, títols destacats i seccions amb espais generosos. El catàleg es presenta en una graella de targetes.

Abans d'implementar-ho en codi es va fer un esbós de la web amb Excalidraw, amb les pantalles principals (inici, catàleg, torrat i contacte). Aquest esbós es conserva com a document de prototipat a `docs/Cim_i_Gra—Esbos_de_la_web.pdf`. A partir d'aquí, el disseny final s'ha construït directament en HTML i CSS com a prototip funcional d'alta fidelitat.

**Enllaç/arxiu del prototip:** `docs/Cim_i_Gra—Esbos_de_la_web.pdf` (esbós fet a Excalidraw).

## 3. Planificació de tasques

| Fase | Tasques | Estat |
|---|---|---|
| 1. Anàlisi | Definir client, objectiu, públic i continguts | Fet |
| 2. Estructura | Crear pàgines i navegació comuna | Fet |
| 3. Disseny | Definir paleta, tipografies, graelles i adaptació responsive | Fet |
| 4. Continguts | Redactar textos i preparar imatges | Fet |
| 5. Implementació | HTML5, CSS extern i JavaScript bàsic | Fet |
| 6. Requisits tècnics | Metadades, Schema.org, formulari i privadesa | Implementat; revisar |
| 7. Validació | Comprovar HTML, CSS, enllaços i accessibilitat | Fet |
| 8. Publicació | Pujar el lloc web a un allotjament | Fet: GitHub Pages (<https://hgardev.github.io/cim-i-gra/>) |
| 9. Presentació | Gravar el vídeo explicatiu de 5 a 8 minuts | Fet |

No s'ha utilitzat un tauler de planificació extern (Trello o equivalent) per a aquest lliurament; el seguiment de tasques s'ha portat directament sobre aquesta llista.


### Organització final dels fitxers

- `index.html` es manté a l'arrel perquè GitHub Pages el serveixi com a pàgina d'inici.
- Les sis pàgines secundàries (`cafes.html`, `torrat.html`, `nosaltres.html`, `punts.html`, `contacte.html` i `privacitat.html`) s'han agrupat dins de `html/`.
- Els fulls CSS i el JavaScript continuen a `css/` i `js/`, respectivament; les imatges i la icona SVG del lloc (`favicon.svg`) són a `img/`.
- Les rutes relatives dels enllaços, els recursos, les metadades d'imatge i la icona s'han ajustat segons la ubicació de cada HTML.

## 4. Decisions tècniques

- HTML5 amb `header`, `nav`, `main`, `section`, `article` i `footer` quan corresponen.
- Fulls CSS modulars compartits (`base.css`, `layout.css`, `pages.css`, `footer.css` i `responsive.css`). Les pàgines enllacen directament aquests cinc mòduls. `style.css` es conserva com a punt d'entrada alternatiu/compatible, tal com indica el seu comentari, però actualment no l'enllaça cap pàgina.
- Disseny adaptable amb Flexbox, Grid i media queries.
- Navegació mòbil desplegable amb JavaScript senzill.
- Peu de pàgina compartit amb enllaços a les xarxes socials.
- Filtres i ordenació del catàleg amb atributs `data-*` i esdeveniments `change`.
- Etiquetes `label` associades als camps del formulari, camps obligatoris i missatge d'estat accessible.
- Dades estructurades Schema.org (`Product` i `Offer`) a cada targeta del catàleg de `html/cafes.html`.
- Dades estructurades Schema.org a cada punt de venda de `html/punts.html` (`name`, `address` amb `PostalAddress`, `telephone`, `openingHours` i `url`): l'obrador i la «Granet Botiga» com a `Store`, i «La Plaça Cafè» com a `CafeOrCoffeeShop`. La «Granet Botiga» es marca específicament com a botiga perquè és el punt previst per connectar-hi, en una altra activitat, un ERP.
- Metadades `description`, `viewport`, `theme-color` i títols específics per pàgina.
- Imatges locals de l'equip a `html/nosaltres.html`; la imatge antiga de fundadors s'ha eliminat.
- `og:image` configurada a totes les pàgines amb `img/og-image.png` (1200×630 px), composta a partir del logotip de la marca (`img/logo-cg.png`) sobre un fons amb la paleta de colors del lloc, amb `og:image:width`, `og:image:height` i `og:image:alt`.
- Etiquetes editorials del catàleg alineades amb les de la pàgina d'inici i rotació cíclica de tres imatges en la graella de nou productes.
- Ajust de `letter-spacing` als titulars hero per evitar que els accents de les vocals quedin massa a prop de les lletres següents.
- Bloc final oliva compartit a inici i «Nosaltres», coherent amb el tractament de «El torrat».
- Mapa de contacte retirat; el mapa d'ubicació es manté a «On trobar-nos» per evitar duplicacions.

## 5. Protecció de dades i galetes

La política de privadesa és un exemple acadèmic, no un document legal aplicable a una empresa real. El formulari no envia ni desa dades. El lloc està allotjat a GitHub Pages i carrega recursos externs de Google Fonts, unpkg/Leaflet, OpenStreetMap France i YouTube, que poden rebre dades tècniques de connexió. La web no incorpora galetes pròpies de seguiment ni analítica, per això no s'ha afegit un bàner de consentiment. Si s'incorporessin eines que utilitzessin galetes no necessàries, caldria revisar el compliment normatiu i implementar una gestió de consentiment adequada.

## 6. Publicació i lliurament

El lloc està publicat a GitHub Pages a <https://hgardev.github.io/cim-i-gra/>. També s'entrega una còpia de fitxers (ZIP) acompanyada del vídeo explicatiu. No s'ha fet servir un prototip a Figma ni un tauler de planificació extern: el disseny i el seguiment de tasques s'han treballat directament sobre el codi i sobre la taula de la secció 3.

Les dades de contacte, els establiments, els noms de productes, els preus i els perfils de l'equip són dades creades per al cas pràctic acadèmic. La interfície del web evita repetir aquesta explicació a les pàgines comercials; l'avís explícit es conserva a la política de privadesa.
