const jokes = [
  'De server draait. Nu de pagina nog.',
  'Ik heb de server opnieuw opgestart. De pagina is nog steeds zoek.',
  'Zelfs mijn AI-assistent kon deze pagina niet vinden.'
]
document.querySelector('#joke').textContent = jokes[Math.floor(Math.random() * jokes.length)]
