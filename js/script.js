const huidigJaar = new Date().getFullYear();
for (const plek of document.querySelectorAll("[data-jaar]")) {
plek.textContent = huidigJaar;
}


