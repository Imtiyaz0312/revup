import React, { useRef } from 'react'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeUp } from '../../../lib/animations.js'

export default function RestaurantsOverlook() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    fadeUp(sectionRef.current.querySelector('.overlook-content'), {
      trigger: sectionRef.current,
    })
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#f7f7f7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="overlook-content"
          style={{ opacity: 0 }}
        >
          <h2 className="section-title font-bold text-black mb-8">
            The Revenue Formula Most Restaurants Overlook
          </h2>

          <p className="body-text text-gray-600 mb-6">
            Many restaurants focus heavily on{' '}
            <strong>customer acquisition</strong>, believing growth comes from
            attracting more first-time visitors. But the real driver of
            long-term success is customer lifetime value—the total revenue a
            customer generates over time.
          </p>

          <p className="body-text text-gray-600 mb-6">
            A customer who visits once creates a transaction. A customer who
            returns five times creates stability. Ten visits create predictable
            revenue. Twenty visits create meaningful business growth. The more
            often customers return, the more profitable{' '}
            <strong>every marketing dollar</strong> becomes.
          </p>

          <p className="body-text text-gray-600">
            That's why the <strong>smartest growth strategy</strong> isn't
            always finding new customers—it's building stronger relationships
            with the customers you already have. Revenue OS is designed to
            maximize every customer relationship, turning one-time diners into
            loyal customers who generate revenue again and again.
          </p>
        </div>
      </div>
    </section>
  )
}