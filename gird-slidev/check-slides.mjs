import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import { parse } from '@slidev/parser'

await fs.mkdir('.checks', { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
const errors = []
page.on('pageerror', error => errors.push(error.message))
const report = []
const deck = await parse(await fs.readFile('slides.md', 'utf8'))
const diagramFiles = {
  'Зачем прогнозировать нагрузку': 'load-scenario',
  'Основное приложение и сервисы': 'citadel',
  'Границы ответственности': 'architecture',
  'Измерение и предупреждение до диспетчера': 'telemetry',
  'Подтверждённая команда': 'commands',
  'Получение обновления': 'updates',
}
for (let index = 1; index <= deck.slides.length; index++) {
  await page.goto(`${process.env.SLIDEV_URL || 'http://localhost:3030'}/${index}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const slide = page.locator('.slidev-layout').filter({ visible: true }).first()
  await slide.screenshot({ path: `.checks/slide-${String(index).padStart(2, '0')}.png` })
  const checks = await slide.evaluate(root => {
    const frame = root.getBoundingClientRect()
    const text = [...root.querySelectorAll('h1,h2,h3,p,li,td,th')].filter(el => !el.closest('svg') && el.textContent.trim())
    const overflow = text.filter(el => {
      const b = el.getBoundingClientRect()
      return b.bottom > frame.bottom - 8 || b.right > frame.right + 1 || b.left < frame.left - 1
    }).map(el => el.textContent.trim())
    const overlaps = []
    for (let i=0; i<text.length; i++) {
      for (let j=i+1; j<text.length; j++) {
        const a=text[i], b=text[j]
        if (a.contains(b)||b.contains(a)) continue
        const x=a.getBoundingClientRect(), y=b.getBoundingClientRect()
        if (Math.min(x.right,y.right)-Math.max(x.left,y.left)>2 && Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2) overlaps.push([a.textContent.trim(),b.textContent.trim()])
      }
    }
    return {overflow,overlaps,errors:[...root.querySelectorAll('.brand-sequence-error')].map(e=>e.textContent),svg:root.querySelectorAll('svg').length}
  })
  report.push({ index, ...checks })
  const title = deck.slides[index - 1].content.match(/^# (.+)$/m)?.[1]
  if (diagramFiles[title]) {
    const svg = slide.locator('svg').first()
    const serialized = await svg.evaluate(el => {
      const clone = el.cloneNode(true)
      const originals = [el, ...el.querySelectorAll('*')]
      const copies = [clone, ...clone.querySelectorAll('*')]
      for (let i=0;i<originals.length;i++) {
        const css = getComputedStyle(originals[i])
        for (const key of ['fill','stroke','stroke-width','font-family','font-size','font-weight','text-anchor']) copies[i].style.setProperty(key,css.getPropertyValue(key))
      }
      clone.setAttribute('xmlns','http://www.w3.org/2000/svg')
      return new XMLSerializer().serializeToString(clone)
    })
    await fs.mkdir('diagrams',{recursive:true})
    await fs.writeFile(`diagrams/${diagramFiles[title]}.svg`, serialized)
  }
}
await fs.writeFile('.checks/report.json',JSON.stringify({report,errors},null,2))
console.log(JSON.stringify({report,errors},null,2))
await browser.close()
