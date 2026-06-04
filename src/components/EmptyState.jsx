import { Link } from 'react-router-dom'
import { FiShoppingBag } from 'react-icons/fi'

export default function EmptyState({ title, message, action = 'Continue shopping', to = '/' }) {
  return (
    <div className="mx-auto max-w-xl rounded-lg bg-white p-10 text-center shadow-sm dark:bg-slate-900">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-3xl text-slate-500 dark:bg-slate-800">
        <FiShoppingBag />
      </div>
      <h1 className="mt-5 text-2xl font-black">{title}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{message}</p>
      <Link to={to} className="mt-6 inline-flex rounded-md bg-amazon-gold px-5 py-3 font-black text-slate-950">
        {action}
      </Link>
    </div>
  )
}
