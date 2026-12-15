import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { STUDIO_INFO } from '../data/studioData'

const NAV_ITEMS = [
  { label: 'Treatments', to: '/treatments' },
  { label: 'Specialists', to: '/team' },
  { label: 'Fusion Care', to: '/about' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/book' },
]

export default function Navbar({ variant = 'solid' }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isOverlay = variant === 'overlay'

  return (
    <header
      className={
        isOverlay
          ? 'absolute inset-x-0 top-0 z-40'
          : 'sticky top-0 z-40 border-b border-[#DDE5EE] bg-white'
      }
    >
      {!isOverlay && <div className="brand-accent-bar h-[3px] w-full" />}

      <div className="mx-auto flex max-w-[1220px] items-center justify-between px-5 py-4 sm:px-8">
        <Link
          to="/"
          className={`group flex items-center transition-transform duration-300 hover:scale-[1.02] ${
            isOverlay
              ? 'rounded-2xl bg-white px-3.5 py-2 shadow-md'
              : ''
          }`}
        >
          <img
            src="/images/logo.png"
            alt="Dr. Paul's Homeozone — Fusion Homeopathy Clinic"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-[13.5px] font-medium transition-colors duration-200 ${
                  isOverlay
                    ? isActive
                      ? 'text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-[#D01820]'
                      : 'text-white/85 hover:text-white'
                    : isActive
                      ? 'text-[#105090] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-[#D01820]'
                      : 'text-[#4C5661] hover:text-[#105090]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span
            className={`text-[12px] font-medium ${
              isOverlay ? 'text-white/80' : 'text-[#6E7885]'
            }`}
          >
            Est. {STUDIO_INFO.founded} · {STUDIO_INFO.hoursToday}
          </span>
          <Link
            to="/book"
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              isOverlay
                ? 'bg-white text-[#105090] shadow-md hover:bg-[#EDF3F8]'
                : 'brand-gradient text-white shadow-sm hover:shadow-md'
            }`}
          >
            Book now
            <ArrowRight className="h-3.5 w-3.5 text-[#D01820]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`inline-flex items-center justify-center rounded-full p-2 transition-colors md:hidden ${
            isOverlay
              ? 'bg-white text-[#14181C] shadow-sm'
              : 'text-[#14181C] hover:bg-[#EDF3F8]'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DDE5EE] bg-white px-5 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-[15px] transition-colors ${
                    isActive
                      ? 'bg-[#E6F4F8] font-medium text-[#105090]'
                      : 'text-[#4C5661] hover:bg-[#F6F8FB]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex items-center justify-between border-t border-[#DDE5EE] pt-3">
              <span className="text-[12px] text-[#6E7885]">
                {STUDIO_INFO.hoursToday}
              </span>
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="brand-gradient rounded-full px-4 py-2 text-[13px] font-medium text-white"
              >
                Book now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
