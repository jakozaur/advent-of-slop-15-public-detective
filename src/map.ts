import { geoOrthographic, geoGraticule10, geoPath, geoDistance } from 'd3-geo'
import { feature } from 'topojson-client'
import countries from 'world-atlas/countries-110m.json'
import { sites } from './sites'

type Point = [number, number]
const atlas = countries as unknown as Parameters<typeof feature>[0]
const land = feature(atlas, 'countries')
const grid = geoGraticule10()
const labels: [string, Point][] = [
  ['FRANCE', [2, 46]],
  ['SPAIN', [-4, 40]],
  ['POLAND', [19, 51.4]],
  ['ROMANIA', [25, 45.8]],
  ['GERMANY', [10, 51.2]],
  ['UKRAINE', [32, 49]],
  ['SWEDEN', [16, 61]],
  ['TURKEY', [34, 39]],
  ['UNITED STATES', [-96, 40]],
  ['CANADA', [-81, 51]],
  ['MEXICO', [-103, 24]],
  ['CHINA', [111, 28]],
  ['VIETNAM', [106, 16]],
  ['BORNEO', [114, 1]],
  ['JAPAN', [138, 36]],
]
const ease = (n: number) => n * n * (3 - 2 * n)

export function mountMap() {
  const box = document.querySelector<HTMLElement>('#map')!
  const canvas = box.querySelector('canvas')!
  const context = canvas.getContext('2d')!
  const projection = geoOrthographic().precision(0.5)
  const path = geoPath(projection, context)
  const entries = Array.from(document.querySelectorAll('.entry'))
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let active = -1
  let center: Point = sites[0]!.point
  let frame = 0

  function draw(zoom: number) {
    const { width: w, height: h } = canvas.getBoundingClientRect()
    if (!w || !h) return
    const ratio = Math.min(2, devicePixelRatio)
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
    }
    const mobile = innerWidth <= 760
    const x = mobile ? w * 0.3 : w * 0.5
    const y = mobile ? h * 0.5 : h * 0.43
    const radius = Math.min(w, h) * (mobile ? 0.44 : 0.365)
    projection
      .translate([x, y])
      .scale(radius * zoom)
      .rotate([-center[0], -center[1]])
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    context.clearRect(0, 0, w, h)
    context.beginPath()
    path({ type: 'Sphere' })
    context.fillStyle = '#252c2a'
    context.fill()
    context.lineWidth = 1
    context.strokeStyle = '#8c8c75'
    context.stroke()
    context.beginPath()
    path(land)
    context.fillStyle = '#d5ccaf'
    context.fill()
    context.lineWidth = 0.6
    context.strokeStyle = '#555948'
    context.stroke()
    context.beginPath()
    path(grid)
    context.strokeStyle = 'rgba(153,144,114,.4)'
    context.stroke()
    if (!mobile && zoom > 2.2) {
      context.font = '600 10px "IBM Plex Mono", monospace'
      context.textAlign = 'center'
      context.fillStyle = '#514d42'
      context.globalAlpha = Math.min(1, (zoom - 2.2) * 4)
      for (const [name, point] of labels) {
        if (geoDistance(point, center) > 0.78) continue
        const [tx, ty] = projection(point)!
        if (tx < 45 || tx > w - 45 || ty < 24 || ty > h * 0.68) continue
        if (
          sites.some((s) => {
            const [sx, sy] = projection(s.point)!
            return Math.abs(sx - tx) < 50 && Math.abs(sy - ty) < 20
          })
        )
          continue
        context.fillText(name, tx, ty)
      }
      context.globalAlpha = 1
    }
    sites.forEach((s, i) => {
      if (geoDistance(s.point, center) > Math.PI / 2) return
      const [px, py] = projection(s.point)!
      context.beginPath()
      context.arc(px, py, i === active ? 6 : 3, 0, Math.PI * 2)
      context.fillStyle = i === active ? '#ff4a19' : '#151a18'
      context.fill()
      context.strokeStyle = '#fff2d6'
      context.lineWidth = 1.25
      context.stroke()
    })
    const [px, py] = projection(sites[active]!.point)!
    if (geoDistance(sites[active]!.point, center) < Math.PI / 2) {
      context.beginPath()
      context.arc(px, py, 12, 0, 2 * Math.PI)
      context.strokeStyle = '#ef4619'
      context.stroke()
    }
  }

  function focus(index: number, instant: boolean) {
    const s = sites[index]!
    const [lon, lat] = s.point
    box.querySelector('#position')!.textContent =
      lat.toFixed(2) + '° N   ' + Math.abs(lon).toFixed(2) + '° ' + (lon < 0 ? 'W' : 'E')
    box.querySelector('strong')!.textContent = s.name
    box.querySelector<HTMLAnchorElement>('#osm')!.href =
      `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`
    box.querySelector<HTMLAnchorElement>('#prev')!.href = '#' + (sites[index - 1]?.id ?? 'atlas')
    box.querySelector<HTMLAnchorElement>('#next')!.href = '#' + (sites[index + 1]?.id ?? 'germany')
    box.querySelector('nav span')!.textContent = '0' + (index + 1) + ' / 07'
    const start = center
    const delta = ((lon - start[0] + 540) % 360) - 180
    const far = geoDistance(start, s.point) > 0.65
    const begin = performance.now()
    const duration = far ? 1550 : 850
    const scale = innerWidth <= 760 ? 2 : 2.75
    cancelAnimationFrame(frame)
    function tick(now: number) {
      const t = instant || reduce.matches ? 1 : Math.min(1, Math.max(0, (now - begin) / duration))
      center = t === 1 ? s.point : [start[0] + delta * ease(t), start[1] + (lat - start[1]) * ease(t)]
      draw(scale - (scale - (far ? 1 : 1.75)) * Math.sin(Math.PI * t) ** 2)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    tick(begin)
  }

  new ResizeObserver(() => {
    if (active >= 0) focus(active, true)
  }).observe(canvas)
  return () => {
    const index = Math.max(
      0,
      entries.findLastIndex(
        (el) => el.getBoundingClientRect().top < innerHeight * (innerWidth <= 760 ? 0.62 : 0.5),
      ),
    )
    if (index !== active) {
      const initial = active === -1
      active = index
      focus(index, initial)
    }
  }
}
