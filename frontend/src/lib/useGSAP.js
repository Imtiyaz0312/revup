import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGSAP(callback, deps = []) {
  const ctx = useRef(null)

  useEffect(() => {
    ctx.current = gsap.context(callback)
    return () => ctx.current.revert()
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
}
