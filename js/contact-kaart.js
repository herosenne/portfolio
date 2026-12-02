const kaart = L.map("kaart").setView([51.3478, 4.6822], 13);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.3478, 4.6822]).addTo(kaart).bindPopup("Sint-Lenaarts").openPopup();

L.rectangle([
    [51.3395, 4.6680],
    [51.3555, 4.6980]
], {
    color: "#fbbf24",
    weight: 2
}).addTo(kaart);