const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
function openMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}
menu.onclick = () => openMenu(!nav.classList.contains('open'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) openMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    openMenu(false)
    menu.focus()
  }
})
const theme = document.querySelector('#theme')
function updateTheme() {
  theme.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'light')
}
updateTheme()
theme.onclick = () => {
  const page = document.documentElement
  page.dataset.theme = page.dataset.theme === 'light' ? 'dark' : 'light'
  try {
    sessionStorage.setItem('theme', page.dataset.theme)
    const preference = JSON.parse(localStorage.getItem('themePreference') || 'null')
    if (preference && preference.expires > Date.now()) {
      localStorage.setItem('themePreference', JSON.stringify({
        theme: page.dataset.theme,
        expires: preference.expires
      }))
    }
  } catch {}
  updateTheme()
}
document.querySelector('[data-jaar]').textContent = new Date().getFullYear()

const rememberTheme = document.getElementById('remember-theme')
if (rememberTheme) {
  const control = document.getElementById('theme-consent-control')
  const status = document.getElementById('theme-consent-status')
  const english = document.documentElement.lang === 'en'
  try {
    const preference = JSON.parse(localStorage.getItem('themePreference') || 'null')
    rememberTheme.checked = Boolean(preference && preference.expires > Date.now())
    control.hidden = false
    rememberTheme.addEventListener('change', () => {
      try {
        if (rememberTheme.checked) {
          const expires = Date.now() + 180 * 24 * 60 * 60 * 1000
          localStorage.setItem('themePreference', JSON.stringify({
            theme: document.documentElement.dataset.theme || 'dark',
            expires
          }))
          status.textContent = english ? 'Your theme preference will be remembered for 180 days.' : 'Je themavoorkeur wordt 180 dagen onthouden.'
        } else {
          localStorage.removeItem('themePreference')
          sessionStorage.setItem('theme', document.documentElement.dataset.theme || 'dark')
          status.textContent = english ? 'Your saved preference has been removed.' : 'Je opgeslagen voorkeur is verwijderd.'
        }
      } catch {
        rememberTheme.checked = false
        status.textContent = english ? 'Your browser does not allow this preference to be saved.' : 'Je browser laat het opslaan van deze voorkeur niet toe.'
      }
    })
  } catch {
    status.textContent = english ? 'Browser storage is unavailable.' : 'Browseropslag is niet beschikbaar.'
  }
}

const form = document.querySelector('form[name=contact]')
if (form && (location.protocol === 'file:' || ['localhost','127.0.0.1'].includes(location.hostname))) {
  form.addEventListener('submit', event => {
    event.preventDefault()
    let status = form.querySelector('[role=status]')
    if (!status) {
      status = document.createElement('p')
      status.className = 'full'
      status.setAttribute('role','status')
      form.append(status)
    }
    status.textContent = document.documentElement.lang === 'en'
      ? 'Local preview. No message was sent.'
      : 'Lokale preview. Er is geen bericht verzonden.'
  })
}
