import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { banners } from '../data/products.js'

export default function HeroSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setActive((index) => (index + 1) % banners.length), 5000)
    return () => window.clearInterval(timer)
  }, [])

  const banner = banners[active]

  return (
    <section id="top" className="relative min-h-[320px] overflow-hidden bg-slate-900 md:min-h-[430px]">
      <AnimatePresence mode="wait">
        <motion.img
          key={banner.image}
          src={banner.image}
          alt=""
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-100 to-transparent dark:from-slate-950" />
      <div className="relative mx-auto flex min-h-[320px] max-w-[1500px] items-center px-4 pb-24 pt-10 md:min-h-[430px]">
        <motion.div key={banner.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl text-white">
          <span className="rounded-sm bg-amazon-gold px-3 py-1 text-xs font-black text-slate-950">{banner.eyebrow}</span>
          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">{banner.title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-100">{banner.copy}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#products" className="inline-flex items-center gap-2 rounded-sm bg-amazon-gold px-5 py-2.5 font-black text-slate-950 transition hover:bg-orange-400">
              {banner.cta} <FiArrowRight />
            </a>
            <a href="#categories" className="rounded-sm border border-white/40 px-5 py-2.5 font-bold text-white backdrop-blur transition hover:bg-white/10">
              Browse categories
            </a>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {banners.map((item, index) => (
          <button
            key={item.title}
            aria-label={`Show banner ${index + 1}`}
            onClick={() => setActive(index)}
            className={`h-2 rounded-full transition-all ${active === index ? 'w-10 bg-amazon-gold' : 'w-2 bg-white/70'}`}
          />
        ))}
      </div>
    </section>
  )
}
