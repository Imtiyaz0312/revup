import React, { useState, useRef, useEffect } from 'react'
import { IMPLEMENTATION_PROCESS } from '../../../data/home/constants.js'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeUp } from '../../../lib/animations.js'
import { ChessKnight, ServerCog, Tags } from 'lucide-react'


function ChessIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 4C13.8 4 12 5.8 12 8C12 9.4 12.7 10.6 13.8 11.4L11 18H21L18.2 11.4C19.3 10.6 20 9.4 20 8C20 5.8 18.2 4 16 4Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="9" y="18" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="7" y="21" width="18" height="3" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  )
}

function GearIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 6V4M16 28V26M6 16H4M28 16H26M8.3 8.3L6.9 6.9M25.1 25.1L23.7 23.7M23.7 8.3L25.1 6.9M6.9 25.1L8.3 23.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 8C6 6.9 6.9 6 8 6H24C25.1 6 26 6.9 26 8V20C26 21.1 25.1 22 24 22H12L6 28V8Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <line x1="11" y1="13" x2="21" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="11" y1="17" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const ICON_MAP = {
  chess: ChessKnight,
  gear: ServerCog,
  chat: Tags,
}

export default function ImplementationProcess() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const intervalRef = useRef(null)


  useGSAP(() => {
    fadeUp(sectionRef.current.querySelector('.process-header'), { trigger: sectionRef.current })
  }, [])

  //   function handleStepClick(idx) {
  //     // clearInterval(interval)
  //     if (idx === activeStep) return
  //     setActiveStep(idx)
  //     if (contentRef.current) {
  //       contentRef.current.style.opacity = '0'
  //       setTimeout(() => {
  //         if (contentRef.current) contentRef.current.style.opacity = '1'
  //       }, 150)
  //     }
  //   }

  //   useEffect(() => {
  //   const interval = setInterval(() => {
  //     setActiveStep((prev) => {
  //       const next = (prev + 1) % IMPLEMENTATION_PROCESS.steps.length

  //       if (contentRef.current) {
  //         contentRef.current.style.opacity = '0'

  //         setTimeout(() => {
  //           if (contentRef.current) {
  //             contentRef.current.style.opacity = '1'
  //           }
  //         }, 150)
  //       }

  //       return next
  //     })
  //   }, 2000)

  //   return () => clearInterval(interval)
  // }, [])
  function handleStepClick(idx) {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    if (idx === activeStep) return

    setActiveStep(idx)

    if (contentRef.current) {
      contentRef.current.style.opacity = '0'

      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.style.opacity = '1'
        }
      }, 150)
    }
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveStep((prev) => {
        const next =
          (prev + 1) % IMPLEMENTATION_PROCESS.steps.length

        if (contentRef.current) {
          contentRef.current.style.opacity = '0'

          setTimeout(() => {
            if (contentRef.current) {
              contentRef.current.style.opacity = '1'
            }
          }, 150)
        }

        return next
      })
    }, 4000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const step = IMPLEMENTATION_PROCESS.steps[activeStep]
  const Icon = ICON_MAP[step.iconType]

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 lg:pb-0 bg-white">
      <div className="max-w-5xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="process-header text-center mb-16" style={{ opacity: 0 }}>
          <h2 className="section-title font-bold text-black tracking-widest mb-2">
            {IMPLEMENTATION_PROCESS.title}
          </h2>
          <p className="section-subtitle text-gray-500">{IMPLEMENTATION_PROCESS.subtitle}</p>
        </div>

        {/* Steps tabs */}
        <div className={`flex ${activeStep ? 'justify-start' : 'justify-center'}  md:flex-row items-center gap-0 border-b border-gray-200 mb-12 `}>
          {IMPLEMENTATION_PROCESS.steps.map((s, idx) => {
            const StepIcon = ICON_MAP[s.iconType]
            const isActive = idx === activeStep
            return (
              <button
                key={s.id}
                onClick={() => handleStepClick(idx)}
                className="flex flex-col justify-center items-center gap-3 flex-1 pb-5 transition-colors duration-200 focus:outline-none p-2 hover:rounded-md hover:bg-gray-100"
                style={{
                  borderBottom: isActive ? '2px solid var(--color-primary-green)' : '2px solid transparent',
                  maxWidth: isActive ? '60%' : '20%',
                  maxHeight: isActive ? '0%' : '100%',
                }}
              >
                <span style={{
                  color: isActive ? 'var(--color-primary-green)' : '#9ca3af',
                  // height: isActive ? '32px' : '0px',
                  // width: isActive ? '32px' : '0px',
                }}>
                  <StepIcon />
                </span>
                {isActive ?
                  <span
                    className="body-small md:btn-secondary-text text-center"
                    style={{ color: isActive ? 'var(--color-primary-green)' : '#9ca3af' }}
                  >
                    {s.step} <br/>{s.label}
                  </span> :
                  <span
                    className="body-small md:btn-secondary-text text-center"
                    style={{ color: isActive ? 'var(--color-primary-green)' : '#9ca3af' }}
                  >
                    {s.step}
                  </span>}
              </button>
            )
          })}
        </div>

        {/* Step content */}
        <div
          ref={contentRef}
          className="max-w-2xl mx-auto transition-opacity duration-300 min-h-[320px] "
          style={{ opacity: 1 }}
        >
          <p
            className="body-text text-gray-800 mb-5"
            dangerouslySetInnerHTML={{ __html: step.content.intro }}
          />
          {step.content.paragraphs.map((para, i) => (
            <p key={i} className="body-text text-gray-600 mb-4">{para}</p>
          ))}
        </div>
      </div>
    </section>
  )
}