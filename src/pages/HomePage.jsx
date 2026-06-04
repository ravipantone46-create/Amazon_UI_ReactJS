import { useEffect, useState } from 'react'
import CategoryGrid from '../components/CategoryGrid.jsx'
import HeroSlider from '../components/HeroSlider.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Skeleton from '../components/Skeleton.jsx'
import { products } from '../data/products.js'

export default function HomePage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <HeroSlider />
      <CategoryGrid />
      <section id="products" className="mx-auto max-w-[1500px] px-4 pb-14">
        <div className="rounded-sm bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-[#cc0c39]">Limited time deals</p>
              <h2 className="mt-2 text-2xl font-bold">Today’s Deals on Amazon.in</h2>
            </div>
            <span className="rounded-sm bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">FREE delivery over ₹499</span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} />)
              : products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>
    </>
  )
}
