import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiHeart, FiShield, FiShoppingCart, FiTruck } from 'react-icons/fi'
import EmptyState from '../components/EmptyState.jsx'
import ProductCarousel from '../components/ProductCarousel.jsx'
import Rating from '../components/Rating.jsx'
import { useStore } from '../hooks/useStore.js'
import { products, reviews } from '../data/products.js'
import { formatPrice, getDiscountedSavings } from '../utils/formatters.js'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { dispatch, wishlist } = useStore()
  const product = products.find((item) => item.id === id)
  const [activeImage, setActiveImage] = useState(product?.gallery?.[0])
  const [zoomStyle, setZoomStyle] = useState({})

  const related = useMemo(
    () => products.filter((item) => item.category === product?.category && item.id !== product?.id).slice(0, 4),
    [product],
  )

  if (!product) {
    return <div className="px-4 py-16"><EmptyState title="Product not found" message="This product may have moved or no longer exists." /></div>
  }

  const wished = wishlist.some((item) => item.id === product.id)

  function updateZoom(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setZoomStyle({ transformOrigin: `${x}% ${y}%`, transform: 'scale(1.55)' })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900 lg:grid-cols-[1fr_1.05fr]">
        <div className="grid gap-4 md:grid-cols-[88px_1fr]">
          <div className="flex gap-3 md:flex-col">
            {product.gallery.map((image) => (
              <button key={image} onClick={() => setActiveImage(image)} className="overflow-hidden rounded-md border-2 border-transparent bg-slate-100 data-[active=true]:border-amazon-orange" data-active={activeImage === image}>
                <img src={image} alt="" className="h-20 w-20 object-cover" />
              </button>
            ))}
          </div>
          <div onMouseMove={updateZoom} onMouseLeave={() => setZoomStyle({})} className="overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
            <img src={activeImage} alt={product.title} style={zoomStyle} className="h-[460px] w-full object-cover transition duration-200" />
          </div>
        </div>
        <div>
          <div className="text-sm text-cyan-700 dark:text-cyan-300">Visit the {product.category} Store</div>
          <h1 className="mt-2 text-3xl font-black leading-tight lg:text-4xl">{product.title}</h1>
          <div className="mt-4"><Rating rating={product.rating} reviews={product.reviews} /></div>
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="text-4xl font-normal">{formatPrice(product.price)}</span>
            <span className="text-slate-500">M.R.P: <span className="line-through">{formatPrice(product.mrp)}</span></span>
            <span className="rounded-sm bg-[#cc0c39] px-3 py-1 font-bold text-white">Deal</span>
            <span className="text-emerald-700">Save {formatPrice(getDiscountedSavings(product))}</span>
          </div>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{product.description}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              [FiTruck, 'FREE delivery by Tomorrow'],
              [FiShield, 'Cash on Delivery eligible'],
              [FiShoppingCart, `${product.stock} in stock`],
            ].map(([Icon, label]) => (
              <div key={label} className="rounded-md bg-slate-100 p-4 text-sm font-bold dark:bg-slate-800">
                <Icon className="mb-2 text-2xl text-cyan-700 dark:text-cyan-300" /> {label}
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <button onClick={() => dispatch({ type: 'ADD_TO_CART', product })} className="rounded-full bg-[#ffd814] py-3 font-medium text-slate-950 hover:bg-[#f7ca00]">Add to Cart</button>
            <Link to="/cart" onClick={() => dispatch({ type: 'ADD_TO_CART', product })} className="rounded-full bg-[#ffa41c] py-3 text-center font-medium text-slate-950 hover:bg-[#fa8900]">Buy Now</Link>
            <button onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', product })} className="grid rounded-md border border-slate-200 px-4 text-2xl hover:text-rose-500 dark:border-slate-700">
              <FiHeart className={wished ? 'fill-current text-rose-500' : ''} />
            </button>
          </div>
        </div>
      </div>
      <section className="mt-8 rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
        <h2 className="text-2xl font-black">Customer reviews</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="rounded-md border border-slate-200 p-4 dark:border-slate-800">
              <Rating rating={review.rating} reviews={0} compact />
              <h3 className="mt-3 font-black">{review.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{review.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ProductCarousel products={related.length ? related : products.slice(0, 4)} />
    </div>
  )
}
