import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { categories } from '../data/products.js'

export default function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto -mt-20 max-w-[1500px] px-4 pb-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">Shop by department</p>
          <h2 className="mt-2 text-2xl font-bold">Explore Amazon.in departments</h2>
        </div>
        <Link to="/search" className="font-bold text-cyan-700 hover:underline dark:text-cyan-300">View all products</Link>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(({ name, icon: Icon, tone }) => (
          <motion.div key={name} whileHover={{ y: -5 }} className="group">
            <Link to={`/search?category=${encodeURIComponent(name)}`} className="block min-h-44 rounded-sm border border-white/60 bg-white p-5 shadow-sm transition hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div className={`grid h-14 w-14 place-items-center rounded-sm bg-gradient-to-br ${tone} text-2xl text-white shadow-lg`}>
                <Icon />
              </div>
              <h3 className="mt-4 font-black">{name}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Curated deals and essentials</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
