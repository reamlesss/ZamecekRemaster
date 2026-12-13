const currentPage = window.location.pathname.split("/").pop() || "index.html";
const restaurantPages = new Set(["restaurant.html", "vinarna.html", "menu.html", "drinks.html"]);

function currentPageAttribute(matches) {
  return matches.includes(currentPage) ? ' aria-current="page"' : "";
}

document.querySelectorAll("[data-site-nav]").forEach((nav) => {
  nav.innerHTML = `
    <a href="index.html#zamecek"${currentPageAttribute(["index.html"])}>Zámeček</a>
    <a href="accommodations.html"${currentPageAttribute(["accommodations.html", "apartments.html"])}>Ubytování</a>
    <a href="rental.html"${currentPageAttribute(["rental.html"])}>Půjčovna</a>
    <a href="photos.html"${currentPageAttribute(["photos.html"])}>Fotogalerie</a>
    <div class="nav-dropdown${restaurantPages.has(currentPage) ? " is-current" : ""}">
      <button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="restaurant-nav-menu">
        Restaurace <span aria-hidden="true">▾</span>
      </button>
      <ul class="nav-dropdown-menu" id="restaurant-nav-menu">
        <li><a href="restaurant.html"${currentPageAttribute(["restaurant.html"])}>Restaurace</a></li>
        <li><a href="vinarna.html"${currentPageAttribute(["vinarna.html"])}>Vinárna</a></li>
        <li><a href="menu.html"${currentPageAttribute(["menu.html"])}>Jídelní lístek</a></li>
        <li><a href="drinks.html"${currentPageAttribute(["drinks.html"])}>Nápojový lístek</a></li>
      </ul>
    </div>
    <a href="weddings.html"${currentPageAttribute(["weddings.html"])}>Svatby &amp; akce</a>
    <a href="contact.html"${currentPageAttribute(["contact.html"])}>Kontakt</a>
    <a class="nav-cta" href="reservations.html"${currentPageAttribute(["reservations.html"])}>Rezervovat <span aria-hidden="true">↗</span></a>
  `;
});
