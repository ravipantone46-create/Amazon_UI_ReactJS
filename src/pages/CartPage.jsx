import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import EmptyState from '../components/EmptyState.jsx'
import { useStore } from '../hooks/useStore.js'
import { formatPrice } from '../utils/formatters.js'

export default function CartPage() {
  const { cart, totals, dispatch } = useStore()

  if (!cart.length) {
    return <div className="px-4 py-16"><EmptyState title="Your cart is empty" message="Add a few deals and your order summary will appear here." /></div>
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_360px]">
      <section className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
        <h1 className="text-3xl font-black">Shopping cart</h1>
        <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
          {cart.map((item) => (
            <article key={item.id} className="grid gap-4 py-5 sm:grid-cols-[132px_1fr_auto]">
              <img src={item.image} alt={item.title} className="h-32 w-32 rounded-md object-cover" />
              <div>
                <h2 className="font-black">{item.title}</h2>
                <p className="mt-1 text-sm text-emerald-600">In stock • Eligible for FREE shipping</p>
                <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', id: item.id })} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-rose-600">
                  <FiTrash2 /> Remove
                </button>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                <strong className="text-xl">{formatPrice(item.price)}</strong>
                <div className="flex items-center overflow-hidden rounded-full border border-slate-200 dark:border-slate-700">
                  <button className="p-2" onClick={() => dispatch({ type: 'UPDATE_QUANTITY', id: item.id, quantity: item.quantity - 1 })}><FiMinus /></button>
                  <span className="min-w-10 text-center font-bold">{item.quantity}</span>
                  <button className="p-2" onClick={() => dispatch({ type: 'UPDATE_QUANTITY', id: item.id, quantity: item.quantity + 1 })}><FiPlus /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <aside className="h-fit rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
        <h2 className="text-2xl font-black">Order summary</h2>
        <div className="mt-5 space-y-3 text-sm">
          <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
          <Row label="Savings" value={`-${formatPrice(totals.savings)}`} />
          <Row label="Shipping" value={totals.shipping ? formatPrice(totals.shipping) : 'FREE'} />
          <Row label="GST estimate" value={formatPrice(totals.tax)} />
        </div>
        <div className="mt-5 flex justify-between border-t border-slate-200 pt-5 text-xl font-black dark:border-slate-800">
          <span>Total</span>
          <span>{formatPrice(totals.total)}</span>
        </div>
        <button className="mt-6 w-full rounded-md bg-amazon-gold py-3 font-black text-slate-950 hover:bg-orange-400">
          Proceed to checkout
        </button>
      </aside>
    </div>
  )
}

function Row({ label, value }) {
  return <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-300">{label}</span><strong>{value}</strong></div>
}
