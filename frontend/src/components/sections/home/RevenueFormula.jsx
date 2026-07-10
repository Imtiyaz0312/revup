import React, { useRef } from 'react'
import { REVENUE_FORMULA } from '../../../data/home/constants.js'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeUp } from '../../../lib/animations.js'

export default function RevenueFormula() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    fadeUp(sectionRef.current.querySelectorAll('.formula-card'), {
      trigger: sectionRef.current,
      stagger: 0.1,
    })
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 overflow-hidden bg-[#F7FAFF]">
      
      {/* =========================================================================
          LAPTOP & DESKTOP LAYOUT (lg and above) - Mind Map with Square Cards
          ========================================================================= */}
      <div className="hidden lg:block relative max-w-[1280px] mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-x-12 gap-y-[240px]">
          
          {/* Row 1 (Top) */}
          <div className="formula-card flex flex-col items-center justify-start text-center opacity-0 px-4">
            <p className="font-poppins text-[15px] text-[#A0AAB4] font-medium leading-relaxed max-w-[280px]">
              {REVENUE_FORMULA.assetText}
            </p>
          </div>
          <div className="formula-card flex flex-col items-center justify-start text-center opacity-0 px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#8BA4F9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[16px]">{REVENUE_FORMULA.problemItems[0].title}</h4>
            </div>
            <p className="font-poppins text-[14px] text-[#A0AAB4] leading-relaxed max-w-[280px]">
              {REVENUE_FORMULA.problemItems[0].body}
            </p>
          </div>
          <div className="formula-card flex flex-col items-center justify-start text-center opacity-0 px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#B4C5E4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
              <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[16px]">No Customer Database</h4>
            </div>
            <p className="font-poppins text-[14px] text-[#A0AAB4] leading-relaxed max-w-[280px]">
              {REVENUE_FORMULA.missedText}
            </p>
          </div>

          {/* Row 2 (Bottom) */}
          <div className="formula-card flex flex-col items-center justify-end text-center opacity-0 px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#A0AAB4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[16px]">Automated Follow-Up</h4>
            </div>
            <p className="font-poppins text-[14px] text-[#A0AAB4] leading-relaxed max-w-[280px]">
              {REVENUE_FORMULA.solutionItems[2].body}
            </p>
          </div>
          <div className="formula-card flex flex-col items-center justify-end text-center opacity-0 px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#C0C9E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[16px]">{REVENUE_FORMULA.problemItems[1].title}</h4>
            </div>
            <p className="font-poppins text-[14px] text-[#A0AAB4] leading-relaxed max-w-[280px]">
              {REVENUE_FORMULA.problemItems[1].body}
            </p>
          </div>
          <div className="formula-card flex flex-col items-center justify-end text-center opacity-0 px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#F99B9B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              </svg>
              <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[16px]">{REVENUE_FORMULA.problemItems[2].title}</h4>
            </div>
            <p className="font-poppins text-[14px] text-[#A0AAB4] leading-relaxed max-w-[280px]">
              {REVENUE_FORMULA.problemItems[2].body}
            </p>
          </div>
        </div>

        {/* Floating Squares */}
        <div className="formula-card max-h-60 absolute top-1/2 left-[33.33%] -translate-x-1/2 -translate-y-1/2 w-[310px] aspect-square flex flex-col items-center justify-center bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-10 text-center opacity-0 border border-gray-50 z-10">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="text-2xl">🚀</span>
            <h3 className="font-poppins text-[#2D3748] font-semibold text-[17px]">{REVENUE_FORMULA.solutionItems[0].title}</h3>
          </div>
          <p className="font-poppins text-[15px] text-[#4A5568] leading-relaxed">{REVENUE_FORMULA.solutionItems[0].body}</p>
        </div>

        <div className="formula-card max-h-60 absolute top-1/2 left-[66.66%] -translate-x-1/2 -translate-y-1/2 w-[310px] aspect-square flex flex-col items-center justify-center bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-10 text-center opacity-0 border border-gray-50 z-10">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-md bg-[#00A3FF] flex items-center justify-center text-white shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="font-poppins text-[#2D3748] font-semibold text-[17px]">{REVENUE_FORMULA.solutionItems[1].title}</h3>
          </div>
          <p className="font-poppins text-[15px] text-[#4A5568] leading-relaxed">{REVENUE_FORMULA.solutionItems[1].body}</p>
        </div>
      </div>

      {/* =========================================================================
          TABLET LAYOUT (md to lg) - 2 Column Staggered Grid
          ========================================================================= */}
      <div className="hidden min-[440px]:flex lg:hidden flex-col gap-12 px-8 max-w-3xl mx-auto">
        <div className="grid grid-cols-2 gap-8 items-center">
          <div className="formula-card bg-white rounded-2xl shadow-lg p-8 col-span-2 text-center border border-gray-50">
             <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-3xl">🚀</span>
              <h3 className="font-poppins text-[#2D3748] font-semibold text-[18px]">{REVENUE_FORMULA.solutionItems[0].title}</h3>
            </div>
            <p className="font-poppins text-[15px] text-[#4A5568] max-w-md mx-auto">{REVENUE_FORMULA.solutionItems[0].body}</p>
          </div>

          <div className="formula-card bg-[#F0F4FC] rounded-xl p-6 text-left border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
               <svg className="w-6 h-6 text-[#8BA4F9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
               </svg>
               <h4 className="font-poppins text-[#6A789A] font-semibold text-[15px]">{REVENUE_FORMULA.problemItems[0].title}</h4>
            </div>
            <p className="font-poppins text-[13px] text-[#8695B0] leading-relaxed">{REVENUE_FORMULA.problemItems[0].body}</p>
          </div>

          <div className="formula-card bg-[#F0F4FC] rounded-xl p-6 text-left border border-gray-100">
             <div className="flex items-center gap-3 mb-3">
               <svg className="w-6 h-6 text-[#A0AAB4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
               </svg>
               <h4 className="font-poppins text-[#6A789A] font-semibold text-[15px]">Automated Follow-Up</h4>
             </div>
             <p className="font-poppins text-[13px] text-[#8695B0] leading-relaxed">{REVENUE_FORMULA.solutionItems[2].body}</p>
          </div>

          <div className="formula-card bg-white rounded-2xl shadow-lg p-8 col-span-2 text-center border border-gray-50">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-md bg-[#00A3FF] flex items-center justify-center text-white shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-poppins text-[#2D3748] font-semibold text-[18px]">{REVENUE_FORMULA.solutionItems[1].title}</h3>
            </div>
            <p className="font-poppins text-[15px] text-[#4A5568] max-w-md mx-auto">{REVENUE_FORMULA.solutionItems[1].body}</p>
          </div>

          <div className="formula-card bg-[#F0F4FC] rounded-xl p-6 text-left border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#C0C9E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h4 className="font-poppins text-[#6A789A] font-semibold text-[15px]">{REVENUE_FORMULA.problemItems[1].title}</h4>
            </div>
            <p className="font-poppins text-[13px] text-[#8695B0] leading-relaxed">{REVENUE_FORMULA.problemItems[1].body}</p>
          </div>

          <div className="formula-card bg-[#F0F4FC] rounded-xl p-6 text-left border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <svg className="w-6 h-6 text-[#F99B9B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              </svg>
              <h4 className="font-poppins text-[#6A789A] font-semibold text-[15px]">{REVENUE_FORMULA.problemItems[2].title}</h4>
            </div>
            <p className="font-poppins text-[13px] text-[#8695B0] leading-relaxed">{REVENUE_FORMULA.problemItems[2].body}</p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MOBILE LAYOUT (sm and below) - Unique Offset Timeline Style
          ========================================================================= */}
      <div className="min-[440px]:hidden flex flex-col gap-6 px-4 max-w-sm mx-auto overflow-visible">
        
        <div className="formula-card self-start w-[85%] bg-white rounded-2xl shadow-xl p-6 ">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🚀</span>
            <h3 className="font-poppins text-[#2D3748] font-semibold text-[15px]">{REVENUE_FORMULA.solutionItems[0].title}</h3>
          </div>
          <p className="font-poppins text-[13.5px] text-[#4A5568]">{REVENUE_FORMULA.solutionItems[0].body}</p>
        </div>

        <div className="formula-card self-end w-[80%] text-right pr-2">
          <div className="flex items-center justify-end gap-2 mb-2">
            <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[14px]">Automated Follow-Up</h4>
            <svg className="w-5 h-5 text-[#A0AAB4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="font-poppins text-[13px] text-[#A0AAB4] leading-relaxed">{REVENUE_FORMULA.solutionItems[2].body}</p>
        </div>

        <div className="formula-card self-start w-[80%] text-left pl-2">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-[#8BA4F9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[14px]">{REVENUE_FORMULA.problemItems[0].title}</h4>
          </div>
          <p className="font-poppins text-[13px] text-[#A0AAB4] leading-relaxed">{REVENUE_FORMULA.problemItems[0].body}</p>
        </div>

        <div className="formula-card self-end w-[85%] bg-white rounded-2xl shadow-xl p-6 ">
          <div className="flex items-center gap-3 mb-3 justify-end">
            <h3 className="font-poppins text-[#2D3748] font-semibold text-[15px]">{REVENUE_FORMULA.solutionItems[1].title}</h3>
            <div className="w-6 h-6  flex items-center justify-center text-white shrink-0">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
          </div>
          <p className="font-poppins text-[13.5px] text-[#4A5568] text-right">{REVENUE_FORMULA.solutionItems[1].body}</p>
        </div>

        <div className="formula-card self-start w-[80%] text-left pl-2">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-[#C0C9E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h4 className="font-poppins text-[#A0AAB4] font-semibold text-[14px]">{REVENUE_FORMULA.problemItems[1].title}</h4>
          </div>
          <p className="font-poppins text-[13px] text-[#A0AAB4] leading-relaxed">{REVENUE_FORMULA.problemItems[1].body}</p>
        </div>

      </div>

    </section>
  )
}