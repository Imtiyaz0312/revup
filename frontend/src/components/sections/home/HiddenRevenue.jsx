import React, { useRef } from 'react'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeUp } from '../../../lib/animations.js'

export default function HiddenRevenue() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    fadeUp(sectionRef.current.querySelector('.hidden-revenue-content'), {
      trigger: sectionRef.current,
    })
    fadeUp(sectionRef.current.querySelector('.highest-roi-content'), {
      trigger: sectionRef.current,
    })
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="hidden-revenue-content"
          style={{ opacity: 0 }}
        >
          <h2 className="section-title font-bold text-black mb-8">
            The Hidden Revenue Leak Most Restaurants Never See
          </h2>

          <p className="body-text text-gray-600 mb-6">
            Every week, <strong>restaurants invest time, money, and effort</strong> to
            bring new customers through their doors. But what happens after the
            first visit? In many cases, the majority of customers never
            return—not because they had a bad experience, but because there was
            no system in place to bring them back.
          </p>

          <p className="body-text text-gray-600 mb-6">
            No follow-up message. No special offer. No loyalty campaign. No
            reminder that keeps your restaurant top of mind. As a result,
            <strong> valuable customers quietly disappear</strong>, forcing
            restaurants to spend even more money acquiring new ones. This
            creates a costly cycle where revenue depends on constantly finding
            the next customer instead of maximizing the value of existing ones.
          </p>

          <p className="body-text text-gray-600">
            The real problem isn't a lack of customers—it's a lack of
            retention. And when customers don't return, profitability, growth,
            and long-term revenue suffer. The restaurants that win are the ones
            that turn <strong>first-time visitors</strong> into{' '}
            <strong>repeat customers</strong> through consistent engagement and
            retention systems.
          </p>
        </div>
        <div
          className="highest-roi-content mt-12"
          style={{ opacity: 0 }}
        >
          <h2 className="section-title font-bold text-black mb-8">
            The Highest-ROI Growth Opportunity In Your Restaurant
          </h2>

          <p className="body-text text-gray-600 mb-6">
            Most restaurants believe growth comes from finding more customers. In reality, some of the biggest revenue gains come from getting existing customers to return more often. Consider this: if the average customer spends  <strong> ₹800 per visit</strong>  and returns just once a month, that single customer can generate  <strong> ₹9,600 in annual revenue.</strong>   Now imagine increasing retention across dozens—or even hundreds—of customers. The <strong>impact quickly compounds into lakhs </strong>of additional revenue without increasing ad spend or relying on more foot traffic.
          </p>

          <p className="body-text text-gray-600 mb-6">
           This is why customer retention is one of the 
            <strong>most profitable investments </strong>a restaurant can make. Revenue OS helps restaurants capture this hidden opportunity by keeping customers engaged, encouraging repeat visits, and turning one-time diners into long-term revenue-generating customers.
          </p>

        
        </div>
      </div>
    </section>
  )
}