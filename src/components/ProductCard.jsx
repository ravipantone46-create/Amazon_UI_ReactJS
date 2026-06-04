import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiEye, FiHeart, FiShoppingCart, FiX } from 'react-icons/fi'
import { useStore } from '../hooks/useStore.js'
import { formatPrice } from '../utils/formatters.js'
import Rating from './Rating.jsx'

export default function ProductCard({ product }) {
  const { wishlist, dispatch } = useStore()
  const [quickView, setQuickView] = useState(false)
  const wished = wishlist.some((item) => item.id === product.id)

  return (
    <>
      <motion.article
        whileHover={{ y: -6 }}
        className="group flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img src={product.image} alt={product.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute left-3 top-3 rounded-sm bg-[#cc0c39] px-2 py-1 text-xs font-bold text-white">
            {product.badge}
          </span>
        </Link>
        <div className="flex flex-1 flex-col p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Sponsored</div>
          <Link to={`/product/${product.id}`} className="mt-2 line-clamp-2 min-h-12 font-semibold hover:text-cyan-700 dark:hover:text-cyan-300">
            {product.title}
          </Link>
          <div className="mt-3"><Rating rating={product.rating} reviews={product.reviews} compact /></div>
          <div className="mt-3 flex flex-wrap items-end gap-2">
            <span className="text-2xl font-normal">{formatPrice(product.price)}</span>
            <span className="text-xs text-slate-500">M.R.P: <span className="line-through">{formatPrice(product.mrp)}</span></span>
            <span className="text-xs text-slate-700 dark:text-slate-300">({product.discount}% off)</span>
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">FREE delivery by Tomorrow</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">Or fastest delivery Today with Prime</p>
          <div className="mt-auto grid grid-cols-[1fr_auto_auto] gap-2 pt-5">
            <button
              onClick={() => dispatch({ type: 'ADD_TO_CART', product })}
              className="flex items-center justify-center gap-2 rounded-full bg-[#ffd814] px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-[#f7ca00]"
            >
              <FiShoppingCart /> Add
            </button>
            <button
              aria-label="Toggle wishlist"
              onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', product })}
              className={`rounded-full border p-2 text-xl transition ${wished ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-slate-200 hover:border-rose-400 hover:text-rose-500 dark:border-slate-700'}`}
            >
              <FiHeart className={wished ? 'fill-current' : ''} />
            </button>
            <button
              aria-label="Quick view"
              onClick={() => setQuickView(true)}
              className="rounded-full border border-slate-200 p-2 text-xl transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700"
            >
              <FiEye />
            </button>
          </div>
        </div>
      </motion.article>
      <AnimatePresence>
        {quickView && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }} className="grid max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl dark:bg-slate-900 md:grid-cols-2">
              <img src={product.image} alt={product.title} className="h-full min-h-80 w-full object-cover" />
              <div className="p-6">
                <button onClick={() => setQuickView(false)} className="ml-auto grid rounded-full p-2 text-xl hover:bg-slate-100 dark:hover:bg-slate-800"><FiX /></button>
                <h2 className="mt-4 text-2xl font-black">{product.title}</h2>
                <div className="mt-3"><Rating rating={product.rating} reviews={product.reviews} /></div>
                <p className="mt-4 text-slate-600 dark:text-slate-300">{product.description}</p>
                <div className="mt-5 text-3xl font-black">{formatPrice(product.price)}</div>
                <button onClick={() => dispatch({ type: 'ADD_TO_CART', product })} className="mt-6 w-full rounded-md bg-amazon-gold py-3 font-black text-slate-950">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
