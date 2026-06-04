import { FiShoppingCart, FiTrash2 } from 'react-icons/fi'
import EmptyState from '../components/EmptyState.jsx'
import { useStore } from '../hooks/useStore.js'
import { formatPrice } from '../utils/formatters.js'

export default function WishlistPage() {
  const { wishlist, dispatch } = useStore()

  if (!wishlist.length) {
    return <div className="px-4 py-16"><EmptyState title="Your wishlist is waiting" message="Save products you love and move them to cart whenever you are ready." /></div>
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-black">Wishlist</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {wishlist.map((product) => (
          <article key={product.id} className="grid grid-cols-[120px_1fr] gap-4 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
            <img src={product.image} alt={product.title} className="h-32 w-full rounded-md object-cover" />
            <div>
              <h2 className="line-clamp-2 font-black">{product.title}</h2>
              <p className="mt-2 text-xl font-black">{formatPrice(product.price)}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => dispatch({ type: 'MOVE_TO_CART', product })} className="flex items-center gap-2 rounded-md bg-amazon-gold px-3 py-2 text-sm font-black text-slate-950">
                  <FiShoppingCart /> Move
                </button>
                <button onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', product })} className="rounded-md border border-slate-200 p-2 text-rose-600 dark:border-slate-700">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
