// footnote show pane
document.querySelectorAll('.footnote-ref').forEach((callout) => {
  callout.querySelector('a').addEventListener('click', function (e) {
    if (
      document.querySelector('.footnotes').classList.contains('show') &&
      e.target.href.includes(window.location.hash)
    ) {
      document.querySelector('.footnotes').classList.remove('show')
    } else {
      document.querySelector('.footnotes').classList.add('show')
    }
  })
})

// footnote backref
document.querySelectorAll('.footnote-backref').forEach((backnote) => {
  backnote.addEventListener('click', function (e) {
    document.querySelector('.footnotes').classList.remove('show')
  })
})
// short and long biblio
document.querySelectorAll('.refAbr').forEach((ref) => {
  ref.addEventListener('click', function () {
    ref.classList.toggle('active')
    ref.nextElementSibling.classList.toggle('show')
  })
})

// note pushed in left bar, show note if fn in the url
if (document.body.querySelector('.footnotes')) {
  document.body.classList.add('footleft')
}

// note footnote
if (window.location.hash.includes('_fn')) {
  document.querySelector('.footnotes').classList.add('show');
  // update the hash for the location
  window.location.hash = window.location.hash;
}

document
  .querySelector('#noteToggle')
  .addEventListener('click', function (event) {
    event.preventDefault()
    showHideFootnotes()
  })

if (document.querySelector('#closenotes')) {
  document
    .querySelector('#closenotes')
    .addEventListener('click', function (event) {
      event.preventDefault()
      showHideFootnotes()
    })
}
function showHideFootnotes() {
  document.querySelector('.footnotes').classList.toggle('show')
}
