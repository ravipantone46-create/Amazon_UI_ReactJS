import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi'
import { FaAmazon } from 'react-icons/fa'

const columns = {
  'Get to Know Us': ['Careers', 'Blog', 'About PrimeMart', 'Investor Relations'],
  'Make Money with Us': ['Sell products', 'Become an affiliate', 'Advertise products', 'Fulfillment'],
  'Let Us Help You': ['Your account', 'Returns center', 'Shipping rates', 'Help center'],
}

export default function Footer() {
  return (
    <footer className="bg-amazon-navy text-slate-200">
      <a href="#top" className="block bg-amazon-blue py-3 text-center text-sm transition hover:bg-slate-700">
        Back to top
      </a>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1.2fr_2fr]">
        <div>
          <div className="flex items-center gap-2 text-3xl font-black text-white">
            <FaAmazon /> PrimeMart
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            A frontend-only Amazon.in-style commerce experience built with React, Tailwind, Context API, Framer Motion, and reusable UI patterns.
          </p>
          <form className="mt-5 flex overflow-hidden rounded-md bg-white text-slate-900">
            <input className="min-w-0 flex-1 px-4 py-3 outline-none" placeholder="Email for deal alerts" />
            <button className="bg-amazon-gold px-4 font-bold text-slate-950">Subscribe</button>
          </form>
          <div className="mt-5 flex gap-3 text-xl">
            {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, index) => (
              <button key={index} className="rounded-full bg-white/10 p-2 transition hover:bg-amazon-gold hover:text-slate-950">
                <Icon />
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-bold text-white">{title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#top" className="hover:text-amazon-gold">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        Built as a portfolio UI. No backend, no real transactions. Prices shown in INR.
      </div>
    </footer>
  )
}
