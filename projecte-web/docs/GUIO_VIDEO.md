# Guió orientatiu del vídeo explicatiu (5–8 minuts)

Aquest guió és una pauta. Explica-ho amb les teves paraules i mostra el lloc web i el codi mentre parles.

## 0:00–0:45 · Presentació del projecte

- Presenta Cim i Gra com una marca de torrefacció de cafè d'especialitat situada a Reus; l'avís sobre el caràcter acadèmic del cas es pot comentar en parlar de la política de privadesa.
- Explica que la web vol donar a conèixer la marca, mostrar els cafès, explicar el procés de torrat i facilitar el contacte.
- Ensenya la pàgina d'inici i la navegació principal.

## 0:45–1:30 · Estructura i decisions de disseny

- Ensenya les pàgines: Inici, Cafès, El torrat, Nosaltres, On trobar-nos i Contacte.
- Comenta la paleta de colors cafè, crema, oliva i caramel.
- Explica l'ús de fotografies, títols serif i textos sans serif.
- Mostra l'esbós fet a Excalidraw (`docs/Cim_i_Gra—Esbos_de_la_web.pdf`) i compara'l amb la web implementada.

## 1:30–3:00 · HTML5 i CSS

- Obre `index.html` i identifica `header`, `nav`, `main`, `section`, `article` i `footer`.
- Mostra els fulls modulars de `css/` (base, layout, pàgines, peu i responsive), compartits per totes les pàgines.
- Explica breument com s'utilitzen Grid i Flexbox per distribuir les targetes i les seccions.
- Ensenya les media queries del final del CSS i comenta com canvia el disseny en pantalles petites.
- Mostra `js/site.js`: menú mòbil, filtres i ordenació del catàleg.

## 3:00–4:00 · Metadades, SEO i dades estructurades

- Obre el `head` d'una pàgina i identifica `charset`, `viewport`, `description` i `title`.
- Explica que cada pàgina té un títol i una descripció propis.
- Ensenya les dades estructurades `Product` i `Offer` amb Schema.org a `cafes.html`.
- Ensenya les dades estructurades de cada punt de venda a `punts.html` (`Store` per a l'obrador i la Granet Botiga, `CafeOrCoffeeShop` per a La Plaça Cafè), i comenta que la Granet Botiga és el punt pensat per a una futura integració amb un ERP.
- Comenta que les imatges tenen text alternatiu i que els encapçalaments segueixen una jerarquia.

## 4:00–5:00 · Formulari i privadesa

- Ensenya el formulari de contacte i els camps obligatoris.
- Prova d'enviar-lo buit per mostrar la validació del navegador.
- Prova'l amb dades fictícies i marca la casella de consentiment.
- Explica que és una demostració: no envia ni desa dades perquè no hi ha servidor ni servei de formularis connectat.
- Obre `privacitat.html` i explica per què no hi ha bàner de galetes: aquesta versió no utilitza galetes pròpies de seguiment ni analítica.

## 5:00–6:15 · Validació i comprovacions

- Mostra el resultat de validar cada HTML al [Nu HTML Checker](https://validator.w3.org/nu/).
- Mostra el resultat de validar el full d’estils (`css/style.css`, que importa els mòduls de `css/`) al [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/).
- Ensenya `docs/VALIDACIO.md` i explica alguna correcció real que hagis fet després de validar.
- Comprova els enllaços, les imatges, el menú mòbil i els filtres del catàleg.

## 6:15–7:00 · Conclusió

- Resumeix què has après sobre HTML semàntic, CSS responsive, metadades i accessibilitat.
- Comenta una dificultat concreta i com l'has resolt.
- Recorda, en el context de l'activitat, que la marca, els productes, els establiments i les dades de contacte formen part del cas pràctic.

**Nota:** per a aquest lliurament, la validació W3C ja s'ha fet i documentat a `docs/VALIDACIO.md`, i s'ha decidit no publicar la web en un allotjament extern ni utilitzar un tauler de planificació extern (Trello o equivalent).


## Actualització visual del 10 de desembre de 2026

- A «Nosaltres» s'han incorporat els retrats locals de les tres persones de l'equip.
- A «Els cafès» les etiquetes segueixen l'estil editorial de la pàgina d'inici i les fotografies segueixen una seqüència cíclica 1–2–3 / 3–1–2 / 2–3–1.
- S'ha ajustat l'espaiat dels titulars grans per millorar la lectura de paraules amb accent.
- `robots.txt` és un fitxer tècnic per als cercadors, no una pàgina del web.
- El carro de compra queda fora de l'abast d'aquesta revisió i es treballarà en una fase posterior.
