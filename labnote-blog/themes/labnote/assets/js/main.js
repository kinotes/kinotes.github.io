// 다크/일반 모드. 직접 고르기 전에는 시스템 설정을 따른다.
const root = document.documentElement
const saved = () => { try { return localStorage.getItem('theme') } catch { return null } }
document.getElementById('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
})
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!saved()) root.dataset.theme = e.matches ? 'dark' : 'light'
})

// 코드 복사
for (const b of document.querySelectorAll('.copy')) {
  const label = b.textContent
  b.addEventListener('click', async () => {
    await navigator.clipboard.writeText(b.closest('.code').querySelector('code').innerText)
    b.textContent = b.dataset.done
    setTimeout(() => { b.textContent = label }, 1500)
  })
}

// 스크린샷 크게 보기: 클릭으로 열고, 좌우 화살표로 넘기고, Esc로 닫는다
const viewer = document.getElementById('viewer')
const shots = [...document.querySelectorAll('.body .shot')]
if (viewer && shots.length) {
  const stage = viewer.querySelector('.stage')
  const text = viewer.querySelector('p')
  const word = document.querySelector('.body').dataset.figure
  let at = 0
  const show = i => {
    at = (i + shots.length) % shots.length
    const link = shots[at].querySelector('.frame')
    const box = document.createElement('div')
    box.className = 'frame'
    const img = new Image()
    img.src = link.href
    img.alt = link.querySelector('img').alt
    box.append(img, ...[...link.querySelectorAll('.pin')].map(p => p.cloneNode(true)))
    stage.replaceChildren(box)
    text.textContent = `${word} ${at + 1}. ${shots[at].querySelector('figcaption').textContent}`
  }
  shots.forEach((s, i) => s.querySelector('.frame').addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    show(i)
    viewer.showModal()
  }))
  for (const b of viewer.querySelectorAll('[data-go]')) {
    b.hidden = shots.length < 2
    b.addEventListener('click', () => show(at + Number(b.dataset.go)))
  }
  viewer.addEventListener('click', e => {
    if (e.target === viewer || e.target === stage || e.target.matches('[data-close]')) viewer.close()
  })
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1)
    if (e.key === 'ArrowRight') show(at + 1)
  })
}
