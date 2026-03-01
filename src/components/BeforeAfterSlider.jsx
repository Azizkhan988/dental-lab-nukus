import { motion } from 'framer-motion'
import { useState, useRef } from 'react'

export default function BeforeAfterSlider({ isDark }) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percent)
  }

  return (
    <section className={`py-24 px-6 ${isDark ? 'bg-[#0a0a0f]' : 'bg-stone-100'}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4 ${isDark ? 'text-white' : 'text-stone-900'}`}>
            Oldin va keyin
          </h2>
          <p className={`text-lg ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
            Wax-up modelidan yakuniy keramika natijasigacha
          </p>
        </motion.div>

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden cursor-col-resize select-none"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={(e) => isDragging && handleMove(e.clientX)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={(e) => isDragging && handleMove(e.touches[0].clientX)}
        >
          {/* Before - Gray 3D Wax-up */}
          <div className="absolute inset-0">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat grayscale"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200')`,
              }}
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg backdrop-blur-sm bg-black/50 text-white text-sm font-medium">
              Wax-up modeli
            </div>
          </div>

          {/* After - Final ceramic */}
          <div 
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200')`,
              }}
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg backdrop-blur-sm bg-black/50 text-white text-sm font-medium">
              Yakuniy keramika
            </div>
          </div>

          {/* Slider line */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">
              <div className="flex gap-0.5">
                <span className="w-0.5 h-3 bg-stone-400 rounded" />
                <span className="w-0.5 h-3 bg-stone-400 rounded" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
