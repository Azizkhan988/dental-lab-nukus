import { motion } from 'framer-motion'

export default function Hero({ isDark }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video/Image Background */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${
          isDark ? 'bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/95 to-[#0a0a0f]' 
          : 'bg-gradient-to-b from-stone-100 via-white/90 to-stone-50'
        }`} />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-6"
        >
          <span className={isDark ? 'text-white' : 'text-stone-900'}>
            Har bir millimetrda aniqlik san'ati
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={`text-lg sm:text-xl md:text-2xl mb-12 max-w-2xl mx-auto ${
            isDark ? 'text-zinc-400' : 'text-stone-600'
          }`}
        >
          Nukusda yangi avlod raqamli stomatologiyasi
        </motion.p>

        <motion.a
          href="tel:+99891199744"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-lg backdrop-blur-xl border transition-all ${
            isDark 
              ? 'bg-white/10 border-white/20 hover:bg-white/20 text-white' 
              : 'bg-stone-900 text-white border-stone-900 hover:bg-stone-800'
          }`}
        >
          📞 Qoʻngʻiroq qilish
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className={`w-6 h-10 rounded-full border-2 ${
            isDark ? 'border-white/30' : 'border-stone-400'
          }`}
        />
      </motion.div>
    </section>
  )
}
