import { FiCreditCard, FiMapPin, FiPackage, FiSettings, FiUser } from 'react-icons/fi'

const orders = [
  { id: 'PM-10482', status: 'Delivered', date: 'June 2, 2026', total: '$229.94' },
  { id: 'PM-10451', status: 'Arriving tomorrow', date: 'June 4, 2026', total: '$74.50' },
  { id: 'PM-10388', status: 'Returned', date: 'May 28, 2026', total: '$39.99' },
]

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="rounded-lg bg-gradient-to-r from-amazon-navy to-amazon-blue p-6 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-white/10 text-3xl"><FiUser /></div>
            <div>
              <p className="text-sm text-slate-300">Welcome back</p>
              <h1 className="text-3xl font-black">Ravi Kumar</h1>
            </div>
          </div>
          <button className="rounded-md bg-amazon-gold px-5 py-3 font-black text-slate-950">Edit profile</button>
        </div>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <section className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-2xl font-black"><FiPackage /> Order history</h2>
          <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
            {orders.map((order) => (
              <div key={order.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-black">{order.id}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{order.date}</p>
                </div>
                <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-bold text-cyan-800">{order.status}</span>
                <strong>{order.total}</strong>
              </div>
            ))}
          </div>
        </section>
        <aside className="space-y-5">
          <Panel icon={FiMapPin} title="Saved addresses" body="Home: Mumbai 400001 • Office: Bandra Kurla Complex" />
          <Panel icon={FiCreditCard} title="Payment methods" body="Visa ending 2042 • UPI linked • Gift card balance $25.00" />
          <Panel icon={FiSettings} title="Account settings" body="Email alerts, language preferences, privacy, and login security." />
        </aside>
      </div>
    </div>
  )
}

function Panel({ icon: Icon, title, body }) {
  return (
    <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
      <Icon className="text-2xl text-cyan-700 dark:text-cyan-300" />
      <h2 className="mt-3 font-black">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
    </div>
  )
}
