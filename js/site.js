// Funcions petites del lloc web: menú mòbil, filtres i formulari de demostració.
// Cada bloc és independent i comprova primer que els elements que
// necessita existeixen a la pàgina (per això el mateix fitxer es pot
// enllaçar a totes les pàgines sense donar errors).
document.addEventListener("DOMContentLoaded", function () {
  // Afegim aquesta classe perquè el CSS sàpiga que JavaScript està
  // actiu i pugui mostrar el botó de menú mòbil (vegeu
  // ".js-enabled .nav-toggle" a responsive.css). Sense JavaScript,
  // el menú es veu sempre obert i el botó roman amagat.
  document.body.classList.add("js-enabled");
  const menuButton = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".main-nav");

  // --- Menú mòbil (hamburguesa) ---
  if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.querySelector(".sr-only").textContent = isOpen ? "Obre el menú" : "Tanca el menú";
      menu.classList.toggle("is-open", !isOpen);
    });
  }

  // --- Filtres i ordenació del catàleg de cafès (cafes.html) ---
  const productGrid = document.getElementById("product-grid");
  if (productGrid) {
    const originFilter = document.getElementById("filter-origin");
    const profileFilter = document.getElementById("filter-profile");
    const sortSelect = document.getElementById("sort-products");
    const count = document.getElementById("results-count");
    const noResults = document.getElementById("no-results");
    const cards = Array.from(productGrid.querySelectorAll(".catalog-card"));

    if (originFilter && profileFilter && sortSelect && count && noResults) {
    // Torna a calcular quines targetes de producte s'han de veure
    // (segons origen i perfil) i, si cal, les reordena. S'executa
    // cada cop que l'usuari canvia algun dels tres selectors.
    function updateProducts() {
      const origin = originFilter.value;
      const profile = profileFilter.value;
      // 1) Mostra/amaga cada targeta segons els filtres triats.
      let visible = cards.filter(function (card) {
        const matchesOrigin = origin === "all" || card.dataset.origin === origin;
        const matchesProfile = profile === "all" || (card.dataset.profile || "").trim() === profile;
        card.hidden = !(matchesOrigin && matchesProfile);
        return !card.hidden;
      });

      // 2) Si hi ha un ordre triat (nom o preu), reordena les
      //    targetes visibles movent-les dins del DOM; si no, les
      //    torna a deixar en l'ordre original del catàleg.
      if (sortSelect.value !== "default") {
        visible.sort(function (a, b) {
          if (sortSelect.value === "name") {
            return a.querySelector("h2").textContent.localeCompare(b.querySelector("h2").textContent, "ca");
          }
          const priceA = Number(a.querySelector('[itemprop="price"]').content);
          const priceB = Number(b.querySelector('[itemprop="price"]').content);
          return sortSelect.value === "price-low" ? priceA - priceB : priceB - priceA;
        });
        visible.forEach(function (card) { productGrid.appendChild(card); });
      } else {
        cards.forEach(function (card) { productGrid.appendChild(card); });
      }

      // 3) Actualitza el comptador de resultats i el missatge de
      //    "cap resultat" si no queda cap targeta visible.
      count.textContent = visible.length + (visible.length === 1 ? " cafè" : " cafès");
      noResults.hidden = visible.length !== 0;
    }

    originFilter.addEventListener("change", updateProducts);
    profileFilter.addEventListener("change", updateProducts);
    sortSelect.addEventListener("change", updateProducts);
    }
  }

  // --- Mapa de punts de venda (punts.html), amb Leaflet + OpenStreetMap ---
  const locationsMap = document.getElementById("locations-map");
  if (locationsMap && window.L) {
    const map = L.map(locationsMap, { scrollWheelZoom: false });
    L.tileLayer("https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", {
      subdomains: "abc",
      minZoom: 1,
      maxZoom: 20,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · ' +
        '<a href="https://www.openstreetmap.fr/usage/">OpenStreetMap France</a>'
    }).addTo(map);

    const locations = [
      {
        name: "Obrador Cim i Gra",
        address: "Carrer de la Riera, 18 · Reus",
        coords: [41.1560, 1.1067]
      },
      {
        name: "La Plaça Cafè",
        address: "Plaça del Mercadal, 4 · Reus",
        coords: [41.15503, 1.10877]
      },
      {
        name: "Granet Botiga",
        address: "Carrer Major, 22 · Cambrils",
        coords: [41.0755, 1.0510]
      }
    ];

    const markers = locations.map(function (location) {
      return L.marker(location.coords)
        .addTo(map)
        .bindPopup("<strong>" + location.name + "</strong><br>" + location.address + "<br><small>Ubicació orientativa</small>");
    });

    // Ajusta el zoom i el centre del mapa perquè es vegin tots els
    // punts de venda alhora, en comptes de fixar unes coordenades
    // i un zoom a mà (així seguirà funcionant si s'afegeixen o es
    // treuen ubicacions de la llista "locations").
    const bounds = L.latLngBounds(locations.map(function (location) { return location.coords; }));
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 13 });
  } else if (locationsMap) {
    // Si la llibreria Leaflet no s'ha pogut carregar (per exemple,
    // sense connexió a internet), no deixem un mapa trencat: hi
    // posem un avís de text i, al HTML, ja hi ha un enllaç extern
    // al mapa com a alternativa.
    locationsMap.textContent = "El mapa interactiu no està disponible ara mateix. Pots consultar les adreces i obrir el mapa extern amb l’enllaç següent.";
    locationsMap.setAttribute("aria-label", "Mapa no disponible. Les adreces es poden consultar al llistat anterior.");
    locationsMap.classList.add("map-unavailable");
  }

  // --- Formulari de contacte (contacte.html) ---
  // No hi ha servidor darrere: només validem els camps amb les
  // regles natives del navegador (required, type="email"...) i
  // mostrem un missatge de confirmació. No s'envia cap dada enlloc.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.querySelector('button[type="submit"]').disabled = false;
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      document.getElementById("form-status").textContent = "Validació correcta. L’enviament en línia no està disponible; pots contactar-nos directament per correu electrònic.";
    });
  }
});