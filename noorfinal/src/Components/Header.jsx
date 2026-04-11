import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const utilLinks = [
  { label: 'Find a Store', path: null },
  { label: 'About Us', path: '/about' },
  { label: 'Track Order', path: null },
]

const navLinks = [
  { label: 'New Arrivals', active: true },
  { label: 'Skincare' },
  { label: 'Makeup' },
  { label: 'Lips' },
  { label: 'Eyes' },
  { label: 'Fragrance' },
  { label: 'Gift Sets' },
  { label: 'Sale', sale: true },
]

function getLinkClass(item) {
  if (item.sale) return 'relative text-sm tracking-widest uppercase px-5 py-4 transition-colors duration-200 group text-[#D4537E] font-medium hover:text-[#8B3055]'
  if (item.active) return 'relative text-sm tracking-widest uppercase px-5 py-4 transition-colors duration-200 group text-[#D4537E]'
  return 'relative text-sm tracking-widest uppercase px-5 py-4 transition-colors duration-200 group text-[#2C1A22] hover:text-[#D4537E]'
}

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="font-sans">

      {/* Announcement Bar */}
      <div className="bg-[#8B3055] text-[#F2C4CE] text-center text-sm tracking-widest py-2.5 px-4 font-light">
        Free shipping on orders over $75 &nbsp;·&nbsp;{' '}
        <span className="text-[#D4AF7A] font-normal">Use code NOOR for 15% off your first order</span>
        &nbsp;·&nbsp; Free returns
      </div>

      <nav className="bg-[#FDF0F3] border-b border-[#F2C4CE]">

        {/* Top Row */}
        <div className="flex items-center justify-between px-6 md:px-10 py-4 border-b border-[#D4AF7A]/20 relative">

          {/* Utility Links */}
          <div className="hidden md:flex items-center gap-6">
            {utilLinks.map((link) =>
              link.path ? (
                <Link
                  key={link.label}
                  to={link.path}
                  className="text-[#8B3055] text-sm tracking-widest uppercase font-light hover:text-[#D4537E] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ) : (
                <span
                  key={link.label}
                  className="text-[#8B3055] text-sm tracking-widest uppercase font-light cursor-pointer hover:text-[#D4537E] transition-colors duration-200"
                >
                  {link.label}
                </span>
              )
            )}
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <Link to="/" className="block">
              <span
                className="block text-[#8B3055] text-3xl font-light italic leading-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Noor
              </span>
              <span className="block text-[#D4AF7A] text-xs tracking-[0.35em] uppercase mt-1 font-normal">
                Beauty & Cosmetics
              </span>
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 ml-auto md:ml-0">

            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[#8B3055] hover:text-[#D4537E] transition-colors p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" />
              </svg>
            </button>

            {/* Account */}
            <Link
              to="/login"
              aria-label="Go to login"
              className="hidden md:flex text-[#8B3055] hover:text-[#D4537E] transition-colors p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </Link>

            {/* Wishlist */}
            <button className="hidden md:flex text-[#8B3055] hover:text-[#D4537E] transition-colors p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M12 21C12 21 3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 13-9 13z" />
              </svg>
            </button>

            {/* Cart */}
            <button className="relative text-[#8B3055] hover:text-[#D4537E] transition-colors p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-[#D4537E] text-white text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-[#8B3055] hover:text-[#D4537E] transition-colors p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" viewBox="0 0 24 24">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="flex items-center gap-3 px-6 md:px-10 py-3 bg-white border-b border-[#F2C4CE]">
            <svg className="w-4 h-4 text-[#8B3055] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
            <input
              autoFocus
              type="text"
              placeholder="Search for lipsticks, serums, foundations…"
              className="flex-1 bg-transparent outline-none text-base text-[#2C1A22] placeholder-[#F2C4CE] tracking-wide font-light"
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="text-[#8B3055] text-xs tracking-widest uppercase hover:text-[#D4537E] transition-colors"
            >
              Close
            </button>
          </div>
        )}

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center justify-center">
          {navLinks.map((item, i) => (
            <React.Fragment key={item.label}>
              <a href="#" className={getLinkClass(item)}>
                {item.label}
                <span className={item.active
                  ? 'absolute bottom-2.5 left-1/2 -translate-x-1/2 h-px bg-[#D4AF7A] transition-all duration-300 w-[calc(100%-40px)]'
                  : 'absolute bottom-2.5 left-1/2 -translate-x-1/2 h-px bg-[#D4AF7A] transition-all duration-300 w-0 group-hover:w-[calc(100%-40px)]'}
                />
              </a>
              {i < navLinks.length - 1 && (
                <span className="w-px h-3 bg-[#D4AF7A]/40 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#F2C4CE]">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href="#"
                className={item.sale
                  ? 'block px-6 py-3.5 text-[#D4537E] text-base tracking-widest uppercase font-medium hover:bg-[#FDF0F3] transition-colors'
                  : 'block px-6 py-3.5 text-[#2C1A22] text-base tracking-widest uppercase border-b border-[#F2C4CE]/50 hover:bg-[#FDF0F3] hover:text-[#D4537E] transition-colors'}
              >
                {item.label}
              </a>
            ))}
            <div className="px-6 py-4 flex gap-6 border-t border-[#F2C4CE]/50">
              {utilLinks.map((link) =>
                link.path ? (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="text-[#8B3055] text-xs tracking-widest uppercase font-light hover:text-[#D4537E] transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <span
                    key={link.label}
                    className="text-[#8B3055] text-xs tracking-widest uppercase font-light"
                  >
                    {link.label}
                  </span>
                )
              )}
            </div>
          </div>
        )}

      </nav>
    </header>
  )
}