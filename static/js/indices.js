window.onload = () => {
  console.log('test')
  let tocObserver = new IntersectionObserver(
    (observables) => {
      for (let observable of observables) {
        if (observable.intersectionRatio > 0.5) {
          if (!observable.target.id) {
            return
          }
          updateToc(observable.target.id)
        }
      }
    },
    {
      threshold: [0.5],
    }
  )
  const titles = document.querySelectorAll('h2')

  for (let title of titles) {
    tocObserver.observe(title)
  }

  function updateToc(id) {
    let tocItemToActivate
    document.querySelectorAll('.subtoc a').forEach((link) => {
      console.log(id)

      if (link.textContent.replace('#', '') == id) {
        tocItemToActivate = link
      }
    })
    if (!tocItemToActivate) return false
    const currentToc = document.querySelector('.activated')
    if (currentToc) {
      currentToc.classList.remove('activated')
    }
    tocItemToActivate.closest('li').classList.add('activated')
  }
}
