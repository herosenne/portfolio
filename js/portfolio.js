const filters = document.querySelector('.filters')
if (filters) {
  filters.hidden = false
  for (const button of filters.children) {
    button.onclick = () => {
      for (const item of filters.children) item.setAttribute('aria-pressed', item === button)
      const ids = button.dataset.ids
      for (const card of document.querySelectorAll('.card')) {
        card.hidden = !!ids && !ids.split(' ').includes(card.dataset.id)
      }
    }
  }
}
