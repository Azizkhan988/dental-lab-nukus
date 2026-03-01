import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const pricingItems = [
  {
    id: 1,
    title: 'Zirconia Premium',
    price: '1 200 000',
    currency: 'UZS',
    features: ['Multilayer ranglar', 'Yuqori mustahkamlik', 'Tabiiy koʻrinish', '10 yil kafolat'],
    span: 'md:col-span-2 md:row-span-2',
    highlight: false,
  },
  {
    id: 2,
    title: 'E.max Vinirlar',
    price: '1 500 000',
    currency: 'UZS',
    features: ['Shveysariya materiali', 'Maksimal estetika', 'Yengil va mustahkam'],
    span: 'md:col-span-1',
    highlight: true,
  },
  {
    id: 3,
    title: 'Vaqtincha tojlar',
    price: '350 000',
    currency: 'UZS',
    features: ['Tez yetkazib berish', 'PMMA material'],
    span: 'md:col-span-1',
    highlight: false,
  },
  {
    id: 4,
    title: 'Implantlar',
    price: '900 000',
    currency: 'UZS',
    features: ['Individual dizayn', 'Titan asos'],
    span: 'md:col-span-1',
    highlight: false,
  },
]

function PriceCard({ item, isDark, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`rounded-2xl p-6 md:p-8 backdrop-blur-xl border relative overflow-hidden ${item.span} ${
        isDark 
          ? 'bg-white/5 border-white/10' 
          : 'bg-white/80 border-stone-200 shadow-lg'
      } ${item.highlight ? (isDark ? 'ring-1 ring-amber-500/30' : 'ring-1 ring-amber-400/50') : ''}`}
    >
      {item.highlight && (
        <span className={`absolute top-4 right-4 px-2 py-1 text-xs font-medium rounded-full ${
          isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-800'
        }`}>
          Tez yetkazib berish 24 soat (+20%)
        </span>
      )}
      <h3 className="font-serif text-xl font-medium mb-2">
        <span className={isDark ? 'text-white' : 'text-stone-900'}>{item.title}</span>
      </h3>
      <div className="flex items-baseline gap-1 mb-4">
        <span className={`text-2xl md:text-3xl font-semibold ${isDark ? 'text-white' : 'text-stone-900'}`}>
          {item.price}
        </span>
        <span className={isDark ? 'text-zinc-400' : 'text-stone-500'}>{item.currency}</span>
      </div>
      <ul className={`space-y-2 text-sm mb-6 ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
        {item.features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="text-green-500">✓</span> {f}
          </li>
        ))}
      </ul>
      <motion.a
        href="tel:+99891199744"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-block w-full py-3 rounded-xl text-center font-medium transition-colors ${
          isDark 
            ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20' 
            : 'bg-stone-900 hover:bg-stone-800 text-white'
        }`}
      >
        Buyurtma berish
      </motion.a>
    </motion.div>
  )
}

export default function BentoPricing({ isDark }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className={`py-24 px-6 ${isDark ? 'bg-[#0d0d12]' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4 ${isDark ? 'text-white' : 'text-stone-900'}`}>
            Narxlar
          </h2>
          <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
            Shaffof narxlar, qoʻshimcha xarajatsiz
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 auto-rows-fr">
          {pricingItems.map((item, i) => (
            <PriceCard key={item.id} item={item} isDark={isDark} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
