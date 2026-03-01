import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const galleryItems = [
  { id: 1, title: 'Artikulyator', desc: 'Aniq okluziya nazorati', span: 'col-span-2 row-span-2', img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800' },
  { id: 2, title: 'Vinirlar mikroskop ostida', desc: '0.01 mm aniqlik', span: 'col-span-2 row-span-1', img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800' },
  { id: 3, title: 'Frezerlash jarayoni', desc: '5 oʻqli CNC', span: 'col-span-1 row-span-2', img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600' },
  { id: 4, title: 'Tayyor tabassum', desc: 'Keramika natijasi', span: 'col-span-2 row-span-1', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800' },
  { id: 5, title: 'CAD modeli', desc: 'Exocad dizayn', span: 'col-span-1 row-span-1', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600' },
]

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  })
}

function GalleryCard({ item, isDark, index }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      custom={index}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`relative overflow-hidden rounded-2xl ${item.span} group`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0">
        <motion.img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </div>
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: hovered ? 1 : 0.7, y: 0 }}
          className={`text-sm font-medium ${isDark ? 'text-zinc-400' : 'text-stone-300'}`}
        >
          {item.desc}
        </motion.span>
        <h3 className="font-serif text-xl md:text-2xl font-medium text-white">
          {item.title}
        </h3>
      </div>
    </motion.div>
  )
}

export default function MacroGallery({ isDark }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className={`py-24 px-6 ${isDark ? 'bg-[#0d0d12]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4 ${isDark ? 'text-white' : 'text-stone-900'}`}>
            Makro koʻrinish
          </h2>
          <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
            Har bir tafsilotda mukammallik
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <GalleryCard key={item.id} item={item} isDark={isDark} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
