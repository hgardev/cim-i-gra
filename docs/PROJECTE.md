# Fitxa del projecte — Cim i Gra

## 1. Contextualització

**Nom:** Cim i Gra  
**Activitat:** torrefacció i venda de cafè d'especialitat.  
**Ubicació del cas pràctic:** Reus, Baix Camp.  
**Tipus de client:** petit obrador independent que selecciona cafès d'origen i els torra en lots petits.

Cim i Gra és una marca fictícia creada per a un projecte acadèmic. La interfície pública presenta la marca, el procés de treball, la selecció de cafès i les vies de contacte amb un to comercial. Les dades del negoci, els establiments, els productes i els perfils de l'equip són contingut del cas pràctic, no informació comercial verificada.

### Objectiu i públic destinatari

L'objectiu és donar a conèixer la torrefactora i els seus productes. El públic destinatari són persones adultes interessades en el cafè, els orígens i els mètodes de preparació a casa, així com cafeteries i petits comerços.

### Continguts i navegació

El lloc consta de set pàgines:

- **Inici:** presentació de la marca, cafès destacats i accés al procés de torrat.
- **Els cafès:** catàleg de nou cafès amb origen, notes de tast, format i preu; inclou filtres i ordenació.
- **El torrat:** explicació de les fases de treball del gra.
- **Nosaltres:** història, valors i perfils de l'equip.
- **On trobar-nos:** establiments ficticis del Baix Camp i mapa interactiu.
- **Contacte:** informació de contacte i formulari amb validació local.
- **Política de privadesa:** informació sobre el tractament de dades i el context acadèmic.

La navegació principal és compartida i el peu de pàgina ofereix accessos a les seccions principals i a les xarxes socials.

## 2. Disseny i prototipat

La identitat visual combina tons foscos de cafè, crema, oliva i caramel. S'utilitza una tipografia serif als títols i una tipografia sans serif als textos. La pàgina d'inici presenta una imatge principal amb text superposat; les pàgines interiors comparteixen capçalera, jerarquia de títols i espais consistents. El catàleg es presenta mitjançant una graella de targetes.

El projecte conserva un esbós visual en PDF a `docs/Cim_i_Gra—Esbos_de_la_web.pdf`. La implementació final s'ha construït en HTML i CSS com a web estàtica funcional.

## 3. Planificació i estat

| Fase | Tasques | Estat |
|---|---|---|
| Anàlisi | Definir el cas, objectiu, públic i continguts | Fet |
| Estructura | Crear les pàgines i la navegació comuna | Fet |
| Disseny | Definir paleta, tipografies, graelles i adaptació responsive | Fet |
| Continguts | Redactar textos i preparar imatges | Fet |
| Implementació | Desenvolupar HTML5, CSS i JavaScript | Fet |
| Requisits tècnics | Metadades, Schema.org, formulari i privadesa | Implementats |
| Validació | Comprovacions de codi, rutes i interaccions documentades a `VALIDACIO.md` | Realitzada |
| Publicació | Publicar el lloc web | Fet: GitHub Pages |
| Presentació | Gravar el vídeo explicatiu | Fet; durada aproximada de 10 minuts |

No s'ha utilitzat un tauler extern de planificació. El seguiment s'ha fet amb aquesta taula i l'historial de canvis del repositori.

## 4. Organització final dels fitxers

- `index.html` es manté a l'arrel perquè GitHub Pages el serveixi com a portada.
- Les sis pàgines secundàries són dins de `html/`.
- Els cinc fulls CSS es troben a `css/`: `base.css`, `layout.css`, `pages.css`, `footer.css` i `responsive.css`.
- El JavaScript es troba a `js/site.js`.
- Les imatges, el logotip, la imatge Open Graph i la icona SVG són a `img/`.
- La documentació i l'esbós visual són a `docs/`.

Les pàgines enllacen directament els cinc mòduls CSS. No s'utilitza `style.css` en la versió actual.

## 5. Decisions tècniques

- HTML5 semàntic amb elements com `header`, `nav`, `main`, `section`, `article` i `footer`.
- CSS modular compartit i disseny adaptable amb Flexbox, Grid i media queries.
- Menú mòbil desplegable amb JavaScript.
- Filtres i ordenació del catàleg mitjançant atributs `data-*` i esdeveniments.
- Formulari amb etiquetes associades als camps, camps obligatoris i validació al navegador. No hi ha enviament ni emmagatzematge de missatges.
- Mapa de la pàgina «On trobar-nos» amb Leaflet i OpenStreetMap. El mapa mostra una zona general; no pretén verificar adreces exactes dels establiments ficticis.
- Metadades específiques per pàgina, incloent-hi `title`, `description`, `viewport` i etiquetes Open Graph.
- Imatge Open Graph `img/og-image.png`, de 1200 × 630 píxels.
- Dades estructurades Schema.org `Product` i `Offer` al catàleg.
- Microdades Schema.org per als establiments de `html/punts.html`: `Store` per a l'obrador i Granet Botiga, i `CafeOrCoffeeShop` per a La Plaça Cafè.

## 6. Protecció de dades i serveis externs

La política de privadesa és un document explicatiu del cas acadèmic, no un document legal aplicable a una empresa real. El formulari no envia ni desa dades perquè no hi ha servidor ni servei extern connectat.

El lloc no incorpora analítica pròpia ni galetes pròpies de seguiment. Alguns recursos es carreguen des de serveis externs: Google Fonts, CDN d'unpkg per a Leaflet, cartografia d'OpenStreetMap i miniatura de YouTube. Aquests serveis poden rebre dades tècniques de connexió quan es carreguen els recursos.

## 7. Publicació i lliurament

- **Web publicada:** https://hgardev.github.io/cim-i-gra/
- **Repositori:** https://github.com/hgardev/cim-i-gra
- **Vídeo:** enregistrament explicatiu adjunt al lliurament, d'aproximadament 10 minuts.

El lliurament inclou la còpia dels fitxers del projecte i el vídeo explicatiu. Les dades de contacte, establiments, productes, preus i perfils són contingut fictici creat per a l'exercici.
