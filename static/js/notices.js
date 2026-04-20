document.querySelectorAll('.technique details').forEach((detail) => {
  detail.addEventListener('click', function (target) {
    if (target.srcElement.tagName == 'SUMMARY') {
      if (!this.hasAttribute('open')) {
        localStorage.setItem(`louvreDetail${this.className}`, 'open')
      } else {
        localStorage.setItem(`louvreDetail${this.className}`, 'close')
      }
    }
  })
})

window.addEventListener('load', function () {
  document.querySelectorAll('.technique details').forEach((detail) => {
    // console.log(detail)
    // console.log(localStorage.getItem(`louvreDetail${detail.className}`))
    if (localStorage.getItem(`louvreDetail${detail.className}`) == 'open') {
      detail.setAttribute('open', 'open')
    }
  })
  if (window.location.hash.endsWith('p0')) {
    document.querySelector('details.notes').setAttribute('open', 'open')
  }
  if (window.location.hash.endsWith('p1')) {
    document.querySelector('details.historique').setAttribute('open', 'open')
  }
  if (window.location.hash.endsWith('p2')) {
    document.querySelector('details.bibliographie').setAttribute('open', 'open')
  }

  // window.location = window.location
})
