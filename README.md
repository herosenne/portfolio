# Portfolio van Senne Van Ginckel

Open index.html of gebruik npm ci en npm run dev voor een lokale preview op http://127.0.0.1:4173. De preview verstuurt geen formulieren.

## Bewerken

- In build.mjs staan de gedeelde sjablonen, introductie, opleiding en ervaring. Bewerk de gegenereerde HTML via dit bestand.
- json/projecten.json bevat de projecten. De Nederlandse tekst staat steeds voor de Engelse tekst. De volgorde bepaalt welke drie projecten op de homepage staan. Controleer bij nieuwe projecten ook de filters in build.mjs en de illustraties in art.mjs.
- Pas de opmaak aan in css/style.css en de Tailwind-instellingen in css/input.css.
- npm run build genereert de statische pagina’s, sitemap, lokale lettertypes, het WebP-portret en de Tailwind-CSS.
- npm run share maakt de deelafbeeldingen na een build. npm test controleert de weergave en interacties. Beide gebruiken een lokale Chrome-installatie.
- Controleer de projectbeschrijvingen voor publicatie. Controleer de formulierverwerking en kaart op de uiteindelijke Netlify-site.
