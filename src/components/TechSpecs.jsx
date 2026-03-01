import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const specs = {
  materiallar: [
    { name: 'Zirconia Multilayer', origin: 'Germaniya', desc: 'Premium koʻp qatlamli keramika' },
    { name: 'E.max Press', origin: 'Shveysariya', desc: 'Litiy disilikat shisha keramika' },
    { name: 'PMMA', origin: 'Yaponiya', desc: 'Vaqtincha konstruksiyalar uchun' },
  ],
  jihozlar: [
    { name: '5 oʻqli frezerlash stani', desc: 'Mikron darajadagi aniqlik' },
    { name: '3D skanerlash 10 mkm', desc: 'Yuqori aniqlikdagi raqamlashtirish' },
  ],
  usullar: [
    { name: 'Exocad modellashtirish', desc: 'Professional CAD tizimi' },
    { name: 'Raqamli okluziya', desc: 'Aniq tishlash tahlili' },
  ],
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

function SpecCard({ title, items, isDark }) {
  return (
    <motion.div
      variants={itemVariants}
      className={`rounded-2xl p-8 backdrop-blur-xl border ${
        isDark 
          ? 'bg-white/5 border-white/10' 
          : 'bg-white/80 border-stone-200 shadow-lg'
      }`}
    >
      <h3 className="font-serif text-xl font-medium mb-6">
        <span className={isDark ? 'text-white' : 'text-stone-900'}>{title}</span>
      </h3>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
            <div className="flex justify-between items-start gap-2">
              <span className={`font-medium ${isDark ? 'text-zinc-200' : 'text-stone-800'}`}>
                {item.name}
              </span>
              {item.origin && (
                <span className={`text-sm ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                  {item.origin}
                </span>
              )}
            </div>
            <p className={`text-sm mt-1 ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
              {item.desc}
            </p>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function TechSpecs({ isDark }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className={`py-24 px-6 ${isDark ? 'bg-[#0a0a0f]' : 'bg-stone-100'}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4 ${isDark ? 'text-white' : 'text-stone-900'}`}>
            Texnik tafsilotlar
          </h2>
          <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
            Faqat eng yaxshi materiallar va jihozlar
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-6"
        >
          <SpecCard title="Materiallar" items={specs.materiallar} isDark={isDark} />
          <SpecCard title="Jihozlar" items={specs.jihozlar} isDark={isDark} />
          <SpecCard title="Usullar" items={specs.usullar} isDark={isDark} />
        </motion.div>
      </div>
    </section>
  )
}
