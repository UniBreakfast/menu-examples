const details = document.querySelectorAll('.accordion details')

details.forEach(d => d.ontoggle = handleToggle)

function handleToggle() {
  if (this.open) {
    details.forEach(d => {
      if (d !== this) d.open = false
    })
  }
}
