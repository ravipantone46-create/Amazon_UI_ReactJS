import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { categories, products } from '../data/products.js'

export default function SearchPage() {
  const [params] = useSearchParams()
  const [sort, setSort] = useState('featured')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [maxPrice, setMaxPrice] = useState(1300)
  const query = params.get('q') || ''

  const filtered = useMemo(() => {
    const result = products
      .filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))
      .filter((product) => category === 'All' || product.category === category)
      .filter((product) => product.price <= maxPrice)

    return [...result].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      return b.reviews - a.reviews
    })
  }, [category, maxPrice, query, sort])

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
        <h2 className="text-xl font-black">Filters</h2>
        <label className="mt-5 block text-sm font-bold">Category</label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 dark:border-slate-700">
          <option>All</option>
          {categories.map((item) => <option key={item.name}>{item.name}</option>)}
        </select>
        <label className="mt-5 block text-sm font-bold">Price up to ${maxPrice}</label>
        <input type="range" min="20" max="1300" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="mt-3 w-full accent-orange-500" />
      </aside>
      <section>
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{filtered.length} results</p>
            <h1 className="text-2xl font-black">{query ? `Search results for "${query}"` : 'Explore products'}</h1>
          </div>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-md border border-slate-200 bg-transparent px-3 py-2 dark:border-slate-700">
            <option value="featured">Featured</option>
            <option value="rating">Customer rating</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
        {filtered.length ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="mt-6"><EmptyState title="No products found" message="Try a different search, category, or price range." to="/search" /></div>
        )}
      </section>
    </div>
  )
}
