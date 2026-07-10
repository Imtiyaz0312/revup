import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function fadeUp(targets, options = {}) {
  const { delay = 0, duration = 0.8, trigger = null, stagger = 0 } = options
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: 'power3.out',
      scrollTrigger: trigger
        ? {
            trigger,
            start: 'top 80%',
            once: true,
          }
        : null,
    }
  )
}

export function fadeLeft(targets, options = {}) {
  const { delay = 0, duration = 0.8, trigger = null } = options
  return gsap.fromTo(
    targets,
    { opacity: 0, x: -50 },
    {
      opacity: 1,
      x: 0,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: trigger
        ? { trigger, start: 'top 80%', once: true }
        : null,
    }
  )
}

export function fadeRight(targets, options = {}) {
  const { delay = 0, duration = 0.8, trigger = null } = options
  return gsap.fromTo(
    targets,
    { opacity: 0, x: 50 },
    {
      opacity: 1,
      x: 0,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: trigger
        ? { trigger, start: 'top 80%', once: true }
        : null,
    }
  )
}

export function staggerCards(targets, options = {}) {
  const { trigger = null, stagger = 0.15, duration = 0.7 } = options
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: 'power2.out',
      scrollTrigger: trigger
        ? { trigger, start: 'top 80%', once: true }
        : null,
    }
  )
}

export function horizontalLoop(items, config = {}) {
  const { speed = 1, paused = false, repeat = -1, reversed = false } = config
  const tl = gsap.timeline({ repeat, paused, defaults: { ease: 'none' } })
  const length = items.length
  const startX = items[0].offsetLeft
  const widths = []
  const xPercents = []
  let totalWidth = 0

  gsap.set(items, {
    xPercent: (i, el) => {
      const w = (widths[i] = parseFloat(gsap.getProperty(el, 'width', 'px')))
      xPercents[i] = parseFloat(gsap.getProperty(el, 'x', 'px')) / w * 100 + gsap.getProperty(el, 'xPercent')
      return xPercents[i]
    },
  })

  gsap.set(items, { x: 0 })
  totalWidth = items[length - 1].offsetLeft + xPercents[length - 1] / 100 * widths[length - 1] - startX + items[length - 1].offsetWidth * gsap.getProperty(items[length - 1], 'scaleX') + (parseFloat(config.paddingRight) || 0)

  items.forEach((item, i) => {
    const curX = xPercents[i] / 100 * widths[i]
    const distanceToStart = item.offsetLeft + curX - startX
    const distanceToLoop = distanceToStart + widths[i] * gsap.getProperty(item, 'scaleX')
    tl.to(item, {
      xPercent: (distanceToStart / widths[i]) * 100 + xPercents[i],
      duration: distanceToStart / speed,
    }, 0)
      .fromTo(item, {
        xPercent: ((distanceToStart - totalWidth) / widths[i]) * 100 + xPercents[i],
      }, {
        xPercent: xPercents[i],
        duration: (distanceToStart - totalWidth + widths[i]) / speed,
        immediateRender: false,
      }, distanceToLoop / speed)
  })

  if (reversed) tl.vars.onReverseComplete = () => tl.totalTime(tl.rawTime() + tl.duration() * 100)

  return {
    next: (vars) => tl.tweenFromTo(0, tl.duration(), { ...vars, immediateRender: false }),
    previous: (vars) => tl.tweenFromTo(tl.duration(), 0, { ...vars, immediateRender: false }),
    toIndex: (index, vars) => {
      let newIndex = gsap.utils.wrap(0, length, index)
      let time = tl.labels['label' + newIndex] || 0
      return tl.tweenTo(time, { ...vars, immediateRender: false })
    },
    times: [],
    play: () => tl.play(),
    pause: () => tl.pause(),
    resume: () => tl.resume(),
    seek: (t) => tl.seek(t),
    progress: (p) => tl.progress(p),
    reverse: () => tl.reverse(),
    duration: () => tl.duration(),
    tl,
  }
}
