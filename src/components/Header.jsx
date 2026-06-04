import { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiChevronDown,
  FiHeart,
  FiMapPin,
  FiMenu,
  FiMoon,
  FiSearch,
  FiShoppingCart,
  FiSun,
  FiUser,
  FiX,
} from 'react-icons/fi'
import { FaAmazon } from 'react-icons/fa'
import { products } from '../data/products.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { useStore } from '../hooks/useStore.js'

const indiaNavItems = [
  'Amazon miniTV',
  'Sell',
  'Best Sellers',
  'Mobiles',
  "Today's Deals",
  'Customer Service',
  'Fashion',
  'Electronics',
  'Prime',
  'New Releases',
  'Home & Kitchen',
  'Amazon Pay',
]

export default function Header() {
  const navigate = useNavigate()
  const { totals, wishlist, darkMode, dispatch } = useStore()
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const debouncedQuery = useDebounce(query)

  const suggestions = useMemo(() => {
    if (!debouncedQuery.trim()) return []
    return products
      .filter((product) => product.title.toLowerCase().includes(debouncedQuery.toLowerCase()))
      .slice(0, 5)
  }, [debouncedQuery])

  function submitSearch(event) {
    event.preventDefault()
    const params = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''
    navigate(`/search${params}`)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 shadow-lg shadow-slate-950/10">
      <div className="bg-amazon-navy text-white">
        <div className="mx-auto flex max-w-[1500px] items-center gap-2 px-2 py-2 sm:px-4">
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="rounded-md p-2 text-xl transition hover:bg-white/10 lg:hidden"
          >
            <FiMenu />
          </button>
          <Link to="/" className="flex min-w-max items-end gap-1 rounded-sm px-2 py-2 transition hover:ring-1 hover:ring-white/80">
            <FaAmazon className="text-4xl" />
            <span className="pb-1 text-sm font-bold tracking-wide">.in</span>
          </Link>
          <button className="hidden min-w-max items-center gap-1 rounded-sm px-2 py-2 text-left transition hover:ring-1 hover:ring-white/80 md:flex">
            <FiMapPin className="text-amazon-gold" />
            <span className="text-xs leading-tight text-slate-300">
              Delivering to Mumbai 400001
              <strong className="block text-sm text-white">Update location</strong>
            </span>
          </button>
          <form onSubmit={submitSearch} className="relative flex flex-1 rounded-sm bg-white text-slate-900 ring-2 ring-transparent focus-within:ring-amazon-gold">
            <select className="hidden rounded-l-sm border-r border-slate-300 bg-slate-100 px-2 text-xs text-slate-700 outline-none sm:block">
              <option>All</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Books</option>
            </select>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Amazon.in"
              className="min-w-0 flex-1 rounded-l-sm px-4 py-2.5 text-sm outline-none sm:rounded-none"
            />
            <button aria-label="Search" className="grid w-12 place-items-center rounded-r-sm bg-amazon-gold text-xl text-slate-950 transition hover:bg-orange-400">
              <FiSearch />
            </button>
            <AnimatePresence>
              {suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-md bg-white shadow-2xl ring-1 ring-slate-200"
                >
                  {suggestions.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setQuery(product.title)
                        navigate(`/product/${product.id}`)
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition hover:bg-slate-100"
                    >
                      <img src={product.image} alt="" className="h-10 w-10 rounded object-cover" />
                      <span className="line-clamp-2">{product.title}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
          <div className="hidden items-center gap-1 lg:flex">
            <button className="flex items-center gap-1 rounded-sm px-2 py-3 text-sm font-bold transition hover:ring-1 hover:ring-white/80">
              🇮🇳 EN <FiChevronDown className="text-xs" />
            </button>
            <div className="relative">
              <button
                onClick={() => setAccountOpen((open) => !open)}
                className="rounded-sm px-2 py-2 text-left text-xs transition hover:ring-1 hover:ring-white/80"
              >
                Hello, sign in
                <strong className="flex items-center gap-1 text-sm">Account & Lists <FiChevronDown className="text-xs" /></strong>
              </button>
              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 w-64 rounded-md bg-white p-4 text-slate-900 shadow-2xl"
                  >
                    <Link to="/dashboard" className="block rounded bg-amazon-gold px-4 py-2 text-center text-sm font-semibold">
                      Sign in
                    </Link>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <span>Your orders</span>
                      <span>Prime</span>
                      <span>Addresses</span>
                      <span>Payments</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <NavLink to="/dashboard" className="rounded-sm px-2 py-2 text-xs transition hover:ring-1 hover:ring-white/80">
              Returns
              <strong className="block text-sm">& Orders</strong>
            </NavLink>
            <button
              aria-label="Toggle dark mode"
              onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
              className="rounded-sm p-3 text-xl transition hover:ring-1 hover:ring-white/80"
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
            <Link to="/wishlist" className="relative rounded-sm p-3 text-xl transition hover:ring-1 hover:ring-white/80">
              <FiHeart />
              <span className="absolute right-1 top-1 rounded-full bg-amazon-gold px-1.5 text-xs font-bold text-slate-950">
                {wishlist.length}
              </span>
            </Link>
            <Link to="/cart" className="relative flex items-center gap-1 rounded-sm p-2 text-xl transition hover:ring-1 hover:ring-white/80">
              <FiShoppingCart className="text-3xl" />
              <span className="absolute left-5 top-0 rounded-full bg-amazon-gold px-1.5 text-xs font-bold text-slate-950">
                {totals.itemCount}
              </span>
              <strong className="text-sm">Cart</strong>
            </Link>
          </div>
        </div>
        <nav className="bg-amazon-blue">
          <div className="mx-auto flex max-w-[1500px] items-center gap-4 overflow-x-auto px-3 py-2 text-sm [scrollbar-width:none]">
            <button onClick={() => setMenuOpen(true)} className="hidden min-w-max items-center gap-1 font-bold lg:flex">
              <FiMenu /> All
            </button>
            {indiaNavItems.map((item) => (
              <a key={item} href="#products" className="transition hover:text-amazon-gold">
                {item}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-50 bg-slate-950/60 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }} className="h-full w-80 max-w-[86vw] bg-white p-5 text-slate-900 dark:bg-slate-900 dark:text-white">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xl font-black"><FiUser /> Hello, shopper</span>
                <button onClick={() => setMenuOpen(false)} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800"><FiX /></button>
              </div>
              <div className="mt-6 grid gap-3">
                {['Home', 'Search', 'Wishlist', 'Cart', 'Dashboard'].map((item) => (
                  <Link key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
                    {item}
                  </Link>
                ))}
                <button onClick={() => dispatch({ type: 'TOGGLE_DARK' })} className="mt-2 flex items-center gap-2 rounded-md bg-slate-100 px-3 py-3 font-semibold dark:bg-slate-800">
                  {darkMode ? <FiSun /> : <FiMoon />} Toggle dark mode
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
