import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import '@fontsource-variable/source-serif-4'
import './style.css'
import { sites, type Site } from './sites'
import { mountMap } from './map'

const chapters = [
  ['promise', 'The promise'],
  ['fracture', 'The cracks appear'],
  ['atlas', 'The unfinished atlas'],
  ['germany', 'The last switch'],
  ['pyramids', 'Our pyramids'],
  ['sources', 'Sources & credits'],
] as const
const records = {
  promise: [
    ['A is for Atom, GE, 1953', 'https://archive.org/details/isforAto1953'],
    [
      'Strauss’s speech and its disputed meaning, NRC',
      'https://www.nrc.gov/education-regulatory-research/history-101/too-cheap-to-meter-a-history-of-the-phrase',
    ],
    [
      'Broadcasting, 8 August 1955',
      'https://www.worldradiohistory.com/Archive-BC/BC-1955/1955-08-08-BC.pdf#page=83',
    ],
    [
      'Broadcasting, 28 November 1955',
      'https://www.worldradiohistory.com/Archive-All-BC/Broadcasting-Magazine/BC-1955/1955-11-28-BC.pdf#page=75',
    ],
  ],
  fracture: [
    [
      'NRC, Three Mile Island',
      'https://www.nrc.gov/regulations-legislation/fact-sheets-brochures/backgrounder-on-the-three-mile-island-accident',
    ],
    [
      'UNSCEAR, Chernobyl',
      'https://www.unscear.org/unscear/uploads/documents/publications/UNSCEAR_1988_Annex-D.pdf#page=5',
    ],
    [
      'IEA, Nuclear Power in OECD Countries',
      'https://www.iea.org/files/a1cdc843-5189-4a35-8a06-62da2f823ad0/NuclearPowerintheOECDCountries.pdf#page=151',
    ],
    [
      'IEA, Nuclear power and avoided emissions',
      'https://www.iea.org/reports/the-path-to-a-new-era-for-nuclear-energy/status-of-nuclear-energy/',
    ],
  ],
  germany: [
    ['Jarvis, Deschenes and Jha, German phase-out study', 'https://www.nber.org/papers/w26598'],
    ['German phase-out', 'https://world-nuclear.org/Information-Library/Country-Profiles/Countries-G-N/Germany'],
    ['Isar dismantling permit', 'https://world-nuclear-news.org/Articles/Permit-issued-for-dismantling-of-Isar-2'],
    [
      'Gundremmingen demolition',
      'https://www.world-nuclear-news.org/articles/cooling-towers-brought-down-at-german-plant',
    ],
  ],
  pyramids: [
    [
      'France’s Court of Audit, The EPR sector, p. 8',
      'https://www.ccomptes.fr/sites/default/files/2023-10/20200709-summary-EPR-sector.pdf#page=8',
    ],
    [
      'Flamanville joins the grid',
      'https://www.world-nuclear-news.org/articles/french-epr-starts-supplying-power',
    ],
    [
      'Coal deliveries to Zimmer, p. 4',
      'https://static1.squarespace.com/static/5fdea9fcb0bc77451632ad52/t/6245cc448f4fb002ad353c4c/1648741445363/CritonCornerJanuary2022%2B%281%29.pdf#page=4',
    ],
    [
      'IAEA, Nuclear Power Reactors in the World, 2025',
      'https://www-pub.iaea.org/MTCD/publications/PDF/RDS-2-45_web.pdf#page=10',
    ],
  ],
}
type Picture = Pick<Site, 'photo' | 'caption' | 'credit' | 'file' | 'license'>
const protest: Picture = {
  photo: 'de3',
  caption: 'Protest at the gates of Kalkar, 25 July 1981.',
  credit: 'Hans van Dijk / Anefo',
  license: 'CC0',
  file: 'Protest_bij_snelle_kweekreactor_Kalkar_(_West_Duitsland_)_toegangshek_naar_Kalka,_Bestanddeelnr_931-6041.jpg',
}
const isar: Picture = {
  photo: 'isar0',
  caption: 'Isar on the riverbank in Bavaria, before the shutdowns.',
  credit: 'E.ON Kernkraft GmbH',
  license: 'CC BY-SA 3.0',
  file: 'Gelände_des_Kernkraftwerk_Isar_(KKI).jpg',
}
const pictures = [protest, ...sites, isar]
const number = (i: number) => String(i + 1).padStart(2, '0')
const external = (name: string, url: string) =>
  `<a href="${url}" target="_blank" rel="noopener">${name} <span aria-hidden="true">↗</span></a>`
const sourceLinks = (pairs: string[][]) => pairs.map(([label, url]) => external(label!, url!)).join(' · ')
const credit = (p: Picture) => {
  const license = p.license.toLowerCase().replace('cc ', '').replace(' ', '/')
  const link =
    p.license === 'Public domain'
      ? p.license
      : external(
          p.license,
          license === 'cc0'
            ? 'https://creativecommons.org/publicdomain/zero/1.0/'
            : 'https://creativecommons.org/licenses/' + license + '/',
        )
  return external(p.credit, 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)) + ' · ' + link
}
const img = (p: Picture) => `<img src="./${p.photo}.webp" alt="${p.caption}" loading="lazy">`
const figure = (p: Picture) => `<figure>
  <button class="zoom" data-photo="${p.photo}" aria-label="Enlarge photograph. ${p.caption}">${img(p)}
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>
  </button>
  <figcaption>${p.caption} ${credit(p)}</figcaption></figure>`
const siteNav = sites.map((s, i) => `<a href="#${s.id}"><b>${number(i)}</b> ${s.name}</a>`).join('')
const entry = (s: Site, i: number) => `<article id="${s.id}" class="entry">
  <div class="label"><b>${number(i)} / 07</b> ${s.place}</div>
  <h3>${s.name}</h3>
  ${figure(s)}
  ${s.story.map((p) => `<p>${p}</p>`).join('')}
  <dl>${[
    ['Broke ground', s.year],
    ['How far it got', s.stage],
    ['Cause of death', s.stop],
    ['Afterlife', s.today],
  ]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('')}</dl>
  <details class="local" data-id="${i}"><summary>Explore ${s.name} on OpenStreetMap</summary></details>
  <div class="refs">${sourceLinks(s.records)}</div>
</article>`
const chapter = (i: number) => `<div class="label"><b>${number(i)}</b> ${chapters[i]![1]}</div>`
const close = '<button class="close" aria-label="Close">×</button>'
const contents = document.querySelector<HTMLDialogElement>('#contents')!
contents.innerHTML =
  close +
  '<h2>Chapters</h2>' +
  chapters
    .map(
      ([id, n], i) => `<a href="#${id}"><b>${number(i)}</b>${n}</a>${i === 2 ? '<div>' + siteNav + '</div>' : ''}`,
    )
    .join('')
document.querySelector('#chapters')!.addEventListener('click', () => contents.showModal())
const photo = document.querySelector<HTMLDialogElement>('#photo')!
for (const dialog of [contents, photo]) {
  dialog.addEventListener('click', (e) => {
    if ((e.target as Element).closest('button,a') || e.target === dialog) dialog.close()
  })
}

document.querySelector('#app')!.innerHTML = `
<section class="hero" id="top">
  <div class="print"></div>
  <div class="cover">
    <div class="label"><i></i>A visual history &nbsp; / &nbsp; 1953–2025</div>
    <h1>Concrete <br>that never <br>went <em>critical</em></h1>
    <p>Seven nuclear plants.<br>One reached criticality.<br>None entered commercial service.</p>
    <a class="scroll label" href="#promise"><span>↓</span>Scroll to explore</a>
  </div>
</section>
<section id="promise">
  <div class="opening prose">
    ${chapter(0)}
    <h2>“Too cheap<br>to meter.”</h2>
    <p>Imagine telling your grandmother that a handful of hot rocks could light her town. Now imagine telling her the electricity would be so cheap the power company might stop keeping track.</p>
    <p>In 1954 Lewis Strauss, chairman of the US Atomic Energy Commission, imagined just that for the next generation. People still argue over which technology he meant. What stuck was the promise.</p>
  </div>
  <div class="comic">
    <figure>
      <div class="strip"><img src="./comic.webp" alt="A fictional 1950s comic. An engineer holds a rock. A turbine turns. A family watches a pie bake." loading="lazy"></div>
      <figcaption>An imagined Cold War advertisement · AI illustration, 2026</figcaption>
    </figure>
    <div class="panels">
      <div><h3>Magic hot rocks.</h3><p>There really was a trick. Split the atoms in uranium and a little bit of matter releases an extraordinary amount of heat.</p></div>
      <div><h3>The familiar part.</h3><p>Use that heat to boil water. Run the steam through a turbine. From there to the kitchen socket, the electricity is just like any other.</p></div>
      <div><h3>Tomorrow, at home.</h3><p>In ${external('“Your Friend... The Atom”', records.promise[2]![1]!)}, a woman controls the climate of her house from bed. Three months later, the same advertisers illustrate ${external('“Electricity from the Atom”', records.promise[3]![1]!)} with a light switch. By November 1955 the miracle already looks ordinary.</p></div>
    </div>
  </div>
  <figure class="film">
    <div><img loading="lazy" src="./film5.webp" alt="A is for Atom title card"><img loading="lazy" src="./film685.webp" alt="A futuristic streamlined train"><img loading="lazy" src="./film825.webp" alt="A luminous giant holding a power line"></div>
    <figcaption>From the original 1953 General Electric promotional film ${external('A is for Atom', 'https://archive.org/details/isforAto1953')} · John Sutherland Productions</figcaption>
  </figure>
</section>
<section id="fracture">
  <div class="darkroom">
    ${figure(protest)}
    <div class="prose">${chapter(1)}<h2>The bill<br>came due.</h2></div>
  </div>
  <div class="prose">
    <p>Uranium was only a small part of the electricity bill. The years between borrowing the first dollar and selling the first kilowatt-hour were expensive. Each delay added interest. A utility could spend a fortune on a plant and still find it cheaper to walk away.</p>
    <p>In 1979 a reactor at Three Mile Island in Pennsylvania partially melted down. In 1986 Chernobyl spread radioactive fallout across Europe. For families living near a construction site, a question about the price of electricity had become a question about staying in their homes.</p>
    <p>The timing matters. Austria had already voted down its finished reactor before either accident. There was no single cause of death.</p>
  </div>
</section>
<section id="atlas">
  <div class="prose">${chapter(2)}<h2>Seven places<br>the future <em>stopped.</em></h2>
    <p>To go critical is to sustain a nuclear chain reaction. Six stations here never got that far. The seventh did. None ever entered commercial service as a nuclear plant.</p>
    <nav class="site-index" aria-label="Jump to a plant">${siteNav}</nav>
  </div>
  <div class="journey">
    <aside id="map" aria-label="Plant locations">
      <canvas aria-hidden="true"></canvas>
      <div class="map-caption"><div id="position" class="label"></div><strong></strong><a id="osm" target="_blank" rel="noopener">OpenStreetMap ↗</a></div>
      <nav aria-label="Map controls"><a id="prev" aria-label="Previous plant">←</a><span></span><a id="next" aria-label="Next plant">→</a></nav>
    </aside>
    <div class="entries">${sites.map(entry).join('')}</div>
  </div>
</section>
<section id="germany">
  <div class="prose">${chapter(3)}<h2>Then we closed<br>the ones that <em>worked.</em></h2></div>
  ${figure(isar)}
  <div class="prose">
    <p>Two reactors shared this bend in the Isar. Germany shut the first in 2011, after the Fukushima disaster in Japan. The other kept sending electricity to the grid for twelve more years.</p>
    <p>Isar 2 was meant to stop at the end of 2022. When Russia’s invasion of Ukraine put gas supplies in doubt, Germany gave it one more winter. On 15 April 2023 it shut down alongside Emsland and Neckarwestheim 2, the last three power reactors in the country.</p>
    <p>Was that too soon? I think so. When researchers looked at the earlier wave of closures after Fukushima, they found that coal plants and imports had filled most of the gap. How much carbon the last three reactors might have saved depends on what would have run instead.</p>
    <p>There’s a point when changing your mind gets much harder. In 2025 the two cooling towers at Gundremmingen, another Bavarian plant, came down.</p>
  </div>
</section>
<section id="pyramids">
  <div class="prose">${chapter(4)}<h2>Our pyramids.</h2>
    <p>Stand at the foot of a cooling tower and look up. That improbable curve, repeated across continents, was our answer to the pyramids. We built them often enough to think we would always know how.</p>
    <p>A drawing can sit in a drawer for thirty years. A team of welders can’t. When the next job never comes, the apprentice learns another trade. The foreman retires. The company that made the valves finds other customers.</p>
    <p>In France, auditors investigating the long delays at Flamanville 3 found that the industry had underestimated how much technical skill it had lost. Construction began in 2007. The first electricity reached the grid in December 2024.</p>
    <p>That same year China started building nine reactors. The knowledge hadn’t vanished from the world. It had worn thin in places that stopped using it.</p>
    <p>Cheap, abundant, low-carbon power would have given us a head start on climate change. Think of the barges bringing coal along the Ohio to Zimmer. Now think of the crews that might have gone straight from finishing one plant to building the next.</p>
    <blockquote>Technological progress is never guaranteed.</blockquote>
  </div>
  <div class="shore"></div>
</section>
<footer id="sources"><div>
  ${chapter(5)}
  <p>This is a selection of sites, not a census. Dates refer to the start of work on site. Completion estimates come from different stages of construction and aren’t directly comparable. The cover and comic are AI illustrations of imagined scenes. All site images are photographs.</p>
  ${chapters
    .slice(0, 5)
    .map(
      ([k, n]) =>
        `<details><summary>${n}</summary>${k === 'atlas' ? sites.map((s) => `<p><strong>${s.name}</strong> · ${sourceLinks(s.records)}<br>Photo · ${credit(s)}</p>`).join('') : sourceLinks(records[k as keyof typeof records]) + (k === 'germany' || k === 'fracture' ? '<p>Photo · ' + credit(k === 'germany' ? isar : protest) + '</p>' : '')}</details>`,
    )
    .join('')}
  <p>Map geometry from ${external('Natural Earth', 'https://www.naturalearthdata.com/')} via World Atlas. Site links open ${external('OpenStreetMap', 'https://www.openstreetmap.org/copyright')}. Photos via Wikimedia Commons, resized and converted to WebP under the indicated licences.</p>
  <a class="label" href="#top">↑ Return to the cover</a>
</div></footer>`

document.querySelectorAll<HTMLButtonElement>('.zoom').forEach(
  (button) =>
    (button.onclick = () => {
      const p = pictures.find((p) => p.photo === button.dataset.photo)!
      photo.innerHTML = close + `<figure>${img(p)}<figcaption>${p.caption} ${credit(p)}</figcaption></figure>`
      photo.showModal()
    }),
)

// Only contact OpenStreetMap when the reader requests a local map.
document.querySelectorAll<HTMLDetailsElement>('.local').forEach((details) => {
  details.ontoggle = () => {
    if (!details.open || details.querySelector('iframe')) return
    const site = sites[Number(details.dataset.id)]!
    const [lon, lat] = site.point
    const bounds = [lon - 0.022, lat - 0.014, lon + 0.022, lat + 0.014].join(',')
    const frame = document.createElement('iframe')
    frame.title = site.name + ' on OpenStreetMap'
    frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bounds}&layer=mapnik&marker=${lat},${lon}`
    details.append(frame)
  }
})
const strip = document.querySelector<HTMLElement>('.strip img')!
const panels = Array.from(document.querySelectorAll<HTMLElement>('.panels>div'))
const progress = document.querySelector<HTMLElement>('#progress')!
const updateMap = mountMap()
function update() {
  progress.style.transform = 'scaleX(' + scrollY / (document.documentElement.scrollHeight - innerHeight) + ')'
  document.querySelector('header')!.classList.toggle('filled', scrollY > 20)
  const panel = Math.max(
    0,
    panels.findLastIndex((p) => p.getBoundingClientRect().top < innerHeight * (innerWidth <= 760 ? 0.69 : 0.48)),
  )
  strip.style.transform = 'translateX(' + (-panel * 100) / 3 + '%)'
  updateMap()
}
window.addEventListener('scroll', update, { passive: true })
window.addEventListener('resize', update)
document.fonts.ready.then(update)
update()
