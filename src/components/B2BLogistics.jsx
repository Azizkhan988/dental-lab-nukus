import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  { num: 1, title: 'Raqamli yoki jismoniy skanerlash', desc: 'Klinikadan skan yoki qolib' },
  { num: 2, title: 'CAD modellashtirish', desc: 'Exocad da professional dizayn' },
  { num: 3, title: 'Shifokor uchun koʻrib chiqish', desc: 'Tasdiqlashdan oldin oldindan koʻrinish' },
  { num: 4, title: 'Frezerlash', desc: '5 oʻqli stankda ishlab chiqarish' },
  { num: 5, title: 'Tez yetkazib berish Nukusda', desc: '24 soat ichida yetkazib berish' },
]

export default function B2BLogistics({ isDark }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className={`py-24 px-6 ${isDark ? 'bg-[#0d0d12]' : 'bg-white'}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4 ${isDark ? 'text-white' : 'text-stone-900'}`}>
            Klinikalar bilan qanday ishlaymiz
          </h2>
          <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
            Nukusdagi shifokorlar uchun B2B xizmatlar
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className={`absolute left-6 top-0 bottom-0 w-px hidden md:block ${
            isDark ? 'bg-white/20' : 'bg-stone-200'
          }`} />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                className="relative flex gap-6 md:gap-8 items-start"
              >
                <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-serif text-lg font-medium ${
                  isDark 
                    ? 'bg-white/10 border border-white/20 text-white' 
                    : 'bg-stone-100 border border-stone-200 text-stone-800'
                }`}>
                  {step.num}
                </div>
                <div className={`flex-1 rounded-2xl p-6 backdrop-blur-xl border ${
                  isDark 
                    ? 'bg-white/5 border-white/10' 
                    : 'bg-stone-50/80 border-stone-200'
                }`}>
                  <h3 className={`font-serif text-xl font-medium mb-2 ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {step.title}
                  </h3>
                  <p className={isDark ? 'text-zinc-400' : 'text-stone-600'}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <a
            href="tel:+99891199744"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-lg transition-all ${
              isDark 
                ? 'bg-white/10 border border-white/20 hover:bg-white/20 text-white' 
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            📞 Hamkorlik uchun qoʻngʻiroq qilish
          </a>
        </motion.div>
      </div>
    </section>
  )
}
