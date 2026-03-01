import { motion } from 'framer-motion'

export default function UltraFooter({ isDark }) {
  return (
    <footer className={`${isDark ? 'bg-[#050508]' : 'bg-stone-900'} text-white`}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-4 text-white/90">
              Aloqa
            </h3>
            <p className="text-white/60 mb-2">
              Nukus, Qoraqalpogʻiston Respublikasi
            </p>
            <a href="tel:+99891199744" className="text-white/90 hover:text-white text-lg font-medium block mb-4">
              +998 91 199 74 44
            </a>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                Telegram
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-medium mb-4 text-white/90">
              Manzil
            </h3>
            <div className={`rounded-2xl overflow-hidden h-64 border ${
              isDark ? 'border-white/10' : 'border-white/20'
            }`}>
              <iframe
                src="https://maps.google.com/maps?q=Nukus,Karakalpakstan,Uzbekistan&z=14&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nukus xaritasi"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Premium Raqamli Stomatologiya Laboratoriyasi
          </p>
          <motion.a
            href="tel:+99891199744"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 font-medium transition-colors"
          >
            Qoʻngʻiroq soʻrash
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
