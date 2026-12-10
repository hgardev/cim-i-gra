# Informe de validació i comprovacions realitzades

Document de seguiment de qualitat previ al lliurament del projecte Cim i Gra. Recull les comprovacions fetes sobre el codi, el contingut i el funcionament del lloc.

## 1. Validació W3C

| Comprovació | Estat |
|---|---|
| Totes les pàgines HTML passades pel [Nu HTML Checker](https://validator.w3.org/nu/) | ✓ Realitzada |
| `css/style.css` i els mòduls importats passats pel [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/) | ✓ Realitzada |
| Errors detectats corregits i tornats a validar | ✓ Realitzada |

## 2. Funcionament

| Comprovació | Estat |
|---|---|
| Navegació entre totes les pàgines a partir de `index.html` | ✓ Realitzada |
| Comprovació de les rutes locals dels enllaços, imatges, fulls d’estil, scripts i favicon després de reorganitzar les carpetes | ✓ Sense rutes trencades |
| Enllaços de navegació i de peu de pàgina | ✓ Realitzats |
| Càrrega de totes les imatges locals | ✓ Realitzada |
| Filtres d'origen i de perfil del catàleg | ✓ Realitzada |
| Ordenació per nom i per preu | ✓ Realitzada |
| Menú desplegable en pantalla petita | ✓ Realitzada |
| Formulari amb camps buits i amb dades vàlides (sense enviament real) | ✓ Realitzada |

## 3. Responsive i accessibilitat

| Comprovació | Estat |
|---|---|
| Inici, catàleg i contacte en amplades mòbil, tauleta i ordinador | ✓ Realitzada |
| Navegació amb teclat i focus visible | ✓ Realitzada |
| Text alternatiu a les imatges informatives | ✓ Realitzada |
| Etiquetes (`label`) associades als camps del formulari | ✓ Realitzada |
| Jerarquia lògica d'encapçalaments | ✓ Realitzada |
| Contrast de textos i botons | ✓ Realitzada |

## 4. Lliurament

| Comprovació | Estat |
|---|---|
| Vídeo explicatiu de 5 a 8 minuts gravat i compartit | ✓ Realitzada |
| Permisos del vídeo i dels enllaços comprovats | ✓ Realitzada |
| Nom del ZIP segons el format indicat pel professorat | ✓ Realitzada |

**Publicació i decisions de planificació:** el lloc està publicat a GitHub Pages (<https://hgardev.github.io/cim-i-gra/>) i també s'entrega com a còpia de fitxers. No s'ha utilitzat un tauler de planificació extern tipus Trello; el seguiment de tasques consta a la taula de `docs/PROJECTE.md`. El prototip visual és l'esbós fet a Excalidraw, a `docs/Cim_i_Gra—Esbos_de_la_web.pdf`.

## 5. Retocs visuals de la darrera revisió

- Logotip ajustat perquè el monograma C·G quedi centrat horitzontalment.
- Miniatura del vídeo de «Nosaltres» carregada des de YouTube (requereix connexió); les fotografies principals i de l'equip són fitxers locals.
- Etiquetes gràfiques de marca afegides als envasos del catàleg i als productes destacats.
- Cita editorial moguda a la part superior de la pàgina d'inici i crida final unificada amb el peu.
- Mapa interactiu d'OpenStreetMap afegit a «On trobar-nos». Mostra la zona Reus–Cambrils, no les adreces exactes, perquè els establiments són ficticis.

## 6. Estat i canvis de la revisió del 10 de desembre de 2026

- Eliminada la fotografia antiga `img/fundadors.jpg`.
- Afegida la imatge `img/og-image.png` (1200×630 px) i la referència `og:image` a totes les pàgines HTML, a partir del logotip de la marca (`img/logo-cg.png`).
- Afegits els retrats locals de Laia Ferrer, Marc Vidal i Júlia Roca als perfils de l'equip de `html/nosaltres.html`, amb textos alternatius i càrrega diferida.
- Ajustat l'espaiat dels titulars hero per millorar la separació visual al voltant dels accents.
- Actualitzades les etiquetes de les nou targetes de `html/cafes.html` amb el llenguatge visual de les etiquetes de `index.html`.
- Aplicat el patró cíclic d'imatges a la graella del catàleg: 1–2–3 / 3–1–2 / 2–3–1.
- Reorganitzats els estils en mòduls CSS compartits; les pàgines enllacen directament els cinc mòduls i `style.css` es manté com a punt d'entrada alternatiu/compatible, però no s'utilitza actualment als HTML.
- Revisats els continguts de les pàgines perquè el to comercial no repeteixi avisos acadèmics fora de la política de privadesa.
- Mapa de localització centralitzat a «On trobar-nos»; no es duplica a Contacte.
- Peu de pàgina amb accessos de navegació i xarxes socials.
- Afegides dades estructurades Schema.org a cada punt de venda de `html/punts.html` (`Store` per a l'obrador i la Granet Botiga, `CafeOrCoffeeShop` per a La Plaça Cafè), amb `name`, `address`, `telephone`, `openingHours` i `url`. La Granet Botiga queda identificada com a botiga de cara a una futura integració amb un ERP en una altra activitat.
- Actualitzada la documentació interna (`README.md`, `docs/PROJECTE.md`, `docs/GUIO_VIDEO.md`) perquè descrigui amb exactitud la versió actual del lloc, el prototip existent i les dades estructurades implementades.


## 7. Organització final i actualització del guió del vídeo

- Mantingut `index.html` a l'arrel del repositori perquè GitHub Pages el pugui servir com a pàgina d'inici.
- Mogudes les altres sis pàgines HTML a `html/` i actualitzats els enllaços interns entre pàgines, els enllaços de navegació i peu, els enllaços cap a la portada i les rutes relatives dels recursos compartits.
- Moguda la icona SVG del lloc des de l'arrel a `img/favicon.svg` i actualitzades les referències a la icona a tots els documents HTML.
- Actualitzats `README.md` i `docs/PROJECTE.md` per reflectir l'estructura definitiva de carpetes i la publicació a GitHub Pages.
- Revisat el guió del vídeo: s'hi han precisat les explicacions de l'estructura HTML/CSS, les funcionalitats JavaScript (inclòs el mapa), les metadades i la política de privadesa. També s'hi han incorporat les millores visibles a l'historial de revisions: ajust de l'alineació del primer bloc, millora visual de «Nosaltres», incorporació de les fotografies dels fundadors, reorganització cíclica de les imatges del catàleg, actualització dels CSS, comentaris per facilitar el manteniment, correccions de validació i actualització de la documentació i de les metadades Open Graph de privacitat.
- El guió final s'ha incorporat a `docs/GUIO_VIDEO.md` i les referències als fitxers HTML s'han adaptat a la nova carpeta `html/`.

Aquest informe documenta l'estat final de les comprovacions i els canvis de codi previs al lliurament.
