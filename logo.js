// see ./2027-logo/ for the main source code
{
  const logoDiv = document.getElementById('logo')
  const canvas = document.createElement('canvas')
  canvas.title = 'GENUARY 27'
  logoDiv.append(canvas)

  for (const type of ['wheel', 'contextmenu'])
    logoDiv.addEventListener(type, e => e.stopPropagation(), {
      capture: true,
      passive: true
    })

  const fallback = error => {
    if (error) console.error(error)
    const img = document.createElement('img')
    img.src = '/img/genuary2027-logo.jpg'
    img.alt = 'GENUARY 27'
    canvas.replaceWith(img)
  }
  if (!navigator.gpu) {
    fallback()
  } else {
    import(
      new URL('2027-logo/build/easl-program.js', document.currentScript.src)
        .href
    )
      .then(({ startEaslProgram }) => {
        const program = startEaslProgram(canvas, { onPrint: () => {} })
        program.finished.catch(fallback)
        new IntersectionObserver(([entry]) =>
          entry.isIntersecting ? program.resume() : program.pause()
        ).observe(canvas)
      })
      .catch(fallback)
  }
}
