import { useState, createContext } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import MacroGallery from './components/MacroGallery'
import TechSpecs from './components/TechSpecs'
import BentoPricing from './components/BentoPricing'
import BeforeAfterSlider from './components/BeforeAfterSlider'
import B2BLogistics from './components/B2BLogistics'
import UltraFooter from './components/UltraFooter'

export const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} })

function App() {
  const [theme, setTheme] = useState('light')
  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const isDark = theme === 'dark'

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`min-h-screen transition-colors duration-700 ${
        isDark 
          ? 'bg-[#0a0a0f] text-zinc-100' 
          : 'bg-stone-50 text-stone-900'
      }`}>
        {/* Theme Toggle */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          onClick={toggleTheme}
          className={`fixed top-6 right-6 z-50 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-xl border transition-all duration-300 ${
            isDark 
              ? 'bg-white/5 border-white/20 hover:bg-white/10 text-zinc-300' 
              : 'bg-black/5 border-stone-200 hover:bg-black/10 text-stone-600'
          }`}
        >
          {isDark ? '☀️ Yorugʻ' : '🌙 Qorongʻu'}
        </motion.button>

        <Hero isDark={isDark} />
        <MacroGallery isDark={isDark} />
        <TechSpecs isDark={isDark} />
        <BentoPricing isDark={isDark} />
        <BeforeAfterSlider isDark={isDark} />
        <B2BLogistics isDark={isDark} />
        <UltraFooter isDark={isDark} />
      </div>
    </ThemeContext.Provider>
  )
}

export default App
