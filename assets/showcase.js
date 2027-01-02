(() => {
  const en = document.documentElement.lang === 'en'
  const t = (zh, english) => en ? english : zh
  const steps = [...document.querySelectorAll('.steps button')]
  const panels = [...document.querySelectorAll('.scene')]
  const pick = i => {
    steps.forEach((b, n) => {
      b.setAttribute('aria-pressed', n === i)
      panels[n].hidden = n !== i
    })
  }
  steps.forEach((b, i) => {
    b.onclick = () => pick(i)
    b.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
      e.preventDefault()
      const n = (i + steps.length + (e.key === 'ArrowLeft' ? -1 : 1)) % steps.length
      steps[n].focus()
      pick(n)
    }
  })
  if (steps.length) {
    pick(0)
    steps[0].parentNode.hidden = false
  }
  for (const img of document.querySelectorAll('.scene img')) {
    const unavailable = () => {
      img.closest('picture').hidden = true
      img.closest('a').querySelector('.fallback').hidden = false
    }
    img.addEventListener('error', unavailable)
    if (img.complete && !img.naturalWidth) unavailable()
  }
  const text = document.querySelector('#script-text')
  if (!text) return
  const duration = document.querySelector('#duration')
  const save = document.querySelector('#get-srt')
  const out = document.querySelector('#trial-preview')
  const status = document.querySelector('#trial-state')
  const stamp = ms => new Date(ms).toISOString().slice(11,23).replace('.',',')
  function render() {
    const lines = text.value.split(/(?<=[。！？!?；;])|(?<=\.)\s+|\n+/u).map(s => s.trim()).filter(Boolean)
    save.disabled = !lines.length
    const weights = lines.map(s => Math.max(4, s.length))
    const total = weights.reduce((a,b) => a+b, 0)
    let elapsed = 0
    const time = () => stamp(Math.round(duration.value * 1000 * elapsed / total))
    out.textContent = lines.map((line, i) => {
      const start = time()
      elapsed += weights[i]
      return [i+1,start+' --> '+time(),line].join('\n')
    }).join('\n\n')
    status.textContent = lines.length ? t('共 '+lines.length+' 段，时长按字数估算。','Estimated timing for '+lines.length+' cues.') : t('请先写一句口播。','Enter a line to start.')
  }
  text.oninput = duration.onchange = render
  save.onclick = () => {
    if (!out.textContent) return
    const a = document.createElement('a')
    const url = URL.createObjectURL(new Blob(['\uFEFF',out.textContent,'\n'], {type:'application/x-subrip;charset=utf-8'}))
    a.href = url
    a.download = 'voiceover.srt'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1500)
  }
  render()
  text.closest('section').hidden = false
})()
