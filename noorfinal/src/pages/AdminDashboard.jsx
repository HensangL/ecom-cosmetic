import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// --- Mock Data ---
const stats = [
  { label: 'Total Revenue', value: '$24,830', change: '+12.5%', up: true },
  { label: 'Total Orders', value: '1,284', change: '+8.2%', up: true },
  { label: 'Total Customers', value: '3,920', change: '+5.1%', up: true },
  { label: 'Avg Order Value', value: '$68.40', change: '-2.3%', up: false },
]

const recentOrders = [
  { id: '#ORD-1041', customer: 'Layla Hassan', product: 'Rose Velvet Lip Kit', amount: '$89.00', status: 'Delivered' },
  { id: '#ORD-1040', customer: 'Sara Al-Amin', product: 'Glow Serum + Moisturiser', amount: '$124.00', status: 'Processing' },
  { id: '#ORD-1039', customer: 'Nadia Karimi', product: 'Berry Blush Palette', amount: '$56.00', status: 'Shipped' },
  { id: '#ORD-1038', customer: 'Amira Youssef', product: 'Noir Perfume Set', amount: '$210.00', status: 'Delivered' },
  { id: '#ORD-1037', customer: 'Fatima Malik', product: 'Hydra Glow Foundation', amount: '$74.00', status: 'Cancelled' },
]

const topProducts = [
  { name: 'Rose Velvet Lip Kit', sold: 312, revenue: '$27,768', stock: 48 },
  { name: 'Glow Serum', sold: 289, revenue: '$21,286', stock: 12 },
  { name: 'Berry Blush Palette', sold: 241, revenue: '$13,496', stock: 95 },
  { name: 'Hydra Glow Foundation', sold: 198, revenue: '$14,652', stock: 31 },
  { name: 'Noir Perfume Set', sold: 154, revenue: '$32,340', stock: 7 },
]

const recentCustomers = [
  { name: 'Layla Hassan', email: 'layla@email.com', orders: 8, initials: 'LH' },
  { name: 'Sara Al-Amin', email: 'sara@email.com', orders: 5, initials: 'SA' },
  { name: 'Nadia Karimi', email: 'nadia@email.com', orders: 3, initials: 'NK' },
  { name: 'Amira Youssef', email: 'amira@email.com', orders: 11, initials: 'AY' },
]

const navItems = [
  {
    label: 'Dashboard', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    )
  },
  {
    label: 'Orders', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    )
  },
  {
    label: 'Products', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    )
  },
  {
    label: 'Customers', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="9" cy="7" r="3" /><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /><path d="M21 21v-2a4 4 0 0 0-3-3.85" />
      </svg>
    )
  },
  {
    label: 'Analytics', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    )
  },
  {
    label: 'Settings', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    )
  },
]

function getStatusClass(status) {
  if (status === 'Delivered') return 'bg-[#EAF3DE] text-[#3B6D11] text-xs px-3 py-1 rounded-full font-medium tracking-wide'
  if (status === 'Processing') return 'bg-[#FAEEDA] text-[#854F0B] text-xs px-3 py-1 rounded-full font-medium tracking-wide'
  if (status === 'Shipped') return 'bg-[#E6F1FB] text-[#185FA5] text-xs px-3 py-1 rounded-full font-medium tracking-wide'
  if (status === 'Cancelled') return 'bg-[#FCEBEB] text-[#A32D2D] text-xs px-3 py-1 rounded-full font-medium tracking-wide'
  return ''
}

export default function AdminDashboard() {
  const [active, setActive] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#FDF0F3] flex" style={{ fontFamily: "'Jost', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#2C1A22] flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-auto`}>

        {/* Logo */}
        <div className="px-6 py-8 border-b border-[#F2C4CE]/10">
          <Link to="/">
            <span className="block text-[#FDF0F3] text-4xl font-light italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Noor</span>
            <span className="block text-[#D4AF7A] text-xs tracking-[0.3em] uppercase mt-1 font-light">Admin Portal</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => { setActive(item.label); setSidebarOpen(false) }}
              className={active === item.label
                ? 'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm tracking-widest uppercase font-medium transition-all duration-200 bg-[#8B3055] text-[#FDF0F3]'
                : 'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm tracking-widest uppercase font-light transition-all duration-200 text-[#F2C4CE]/60 hover:bg-[#F2C4CE]/10 hover:text-[#F2C4CE]'}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Admin info */}
        <div className="px-4 py-6 border-t border-[#F2C4CE]/10">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-9 h-9 rounded-full bg-[#8B3055] flex items-center justify-center text-[#F2C4CE] text-sm font-medium flex-shrink-0">
              AD
            </div>
            <div>
              <p className="text-[#FDF0F3] text-sm font-medium">Admin</p>
              <p className="text-[#F2C4CE]/50 text-xs font-light">admin@noor.com</p>
            </div>
          </div>
          <Link
            to="/login"
            className="mt-3 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm tracking-widest uppercase font-light text-[#F2C4CE]/60 hover:bg-[#F2C4CE]/10 hover:text-[#F2C4CE] transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Bar */}
        <div className="bg-white border-b border-[#F2C4CE] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-[#8B3055] hover:text-[#D4537E] transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <h1 className="text-[#2C1A22] text-xl font-medium">{active}</h1>
              <p className="text-[#8B3055]/50 text-xs font-light tracking-wide">Welcome back, Admin</p>
            </div>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center gap-3 bg-[#FDF0F3] border border-[#F2C4CE] rounded-xl px-4 py-2.5 w-64">
            <svg className="w-4 h-4 text-[#D4537E] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
            <input
              type="text"
              placeholder="Search orders, products…"
              className="bg-transparent outline-none text-sm text-[#2C1A22] placeholder-[#D4537E]/40 font-light w-full"
            />
          </div>
        </div>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 space-y-6 overflow-auto">

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-[#F2C4CE] rounded-2xl px-6 py-5">
                <p className="text-[#8B3055]/60 text-xs tracking-widest uppercase font-light mb-2">{s.label}</p>
                <p className="text-[#2C1A22] text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{s.value}</p>
                <p className={s.up ? 'text-[#3B6D11] text-sm font-medium mt-1' : 'text-[#A32D2D] text-sm font-medium mt-1'}>
                  {s.up ? '↑' : '↓'} {s.change} <span className="text-[#8B3055]/40 font-light">vs last month</span>
                </p>
              </div>
            ))}
          </div>

          {/* Recent Orders + Top Customers */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            {/* Recent Orders */}
            <div className="xl:col-span-2 bg-white border border-[#F2C4CE] rounded-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-[#F2C4CE] flex items-center justify-between">
                <h2 className="text-[#2C1A22] text-lg font-medium">Recent Orders</h2>
                <button className="text-[#D4537E] text-sm font-light tracking-wide hover:text-[#8B3055] transition-colors">View all</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#F2C4CE]/50">
                      <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Order</th>
                      <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Customer</th>
                      <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light hidden md:table-cell">Product</th>
                      <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Amount</th>
                      <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order, i) => (
                      <tr key={order.id} className={i < recentOrders.length - 1 ? 'border-b border-[#F2C4CE]/30 hover:bg-[#FDF0F3]/50 transition-colors' : 'hover:bg-[#FDF0F3]/50 transition-colors'}>
                        <td className="px-6 py-4 text-[#D4537E] text-sm font-medium">{order.id}</td>
                        <td className="px-6 py-4 text-[#2C1A22] text-sm font-light">{order.customer}</td>
                        <td className="px-6 py-4 text-[#2C1A22]/60 text-sm font-light hidden md:table-cell">{order.product}</td>
                        <td className="px-6 py-4 text-[#2C1A22] text-sm font-medium">{order.amount}</td>
                        <td className="px-6 py-4">
                          <span className={getStatusClass(order.status)}>{order.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Customers */}
            <div className="bg-white border border-[#F2C4CE] rounded-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-[#F2C4CE] flex items-center justify-between">
                <h2 className="text-[#2C1A22] text-lg font-medium">Top Customers</h2>
                <button className="text-[#D4537E] text-sm font-light tracking-wide hover:text-[#8B3055] transition-colors">View all</button>
              </div>
              <div className="divide-y divide-[#F2C4CE]/30">
                {recentCustomers.map((c) => (
                  <div key={c.name} className="flex items-center gap-4 px-6 py-4 hover:bg-[#FDF0F3]/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-[#F2C4CE]/60 flex items-center justify-center text-[#8B3055] text-sm font-medium flex-shrink-0">
                      {c.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#2C1A22] text-sm font-medium truncate">{c.name}</p>
                      <p className="text-[#8B3055]/50 text-xs font-light truncate">{c.email}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-[#D4537E] text-sm font-medium">{c.orders}</p>
                      <p className="text-[#8B3055]/40 text-xs font-light">orders</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white border border-[#F2C4CE] rounded-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-[#F2C4CE] flex items-center justify-between">
              <h2 className="text-[#2C1A22] text-lg font-medium">Top Products</h2>
              <button className="text-[#D4537E] text-sm font-light tracking-wide hover:text-[#8B3055] transition-colors">View all</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#F2C4CE]/50">
                    <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Product</th>
                    <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Units Sold</th>
                    <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Revenue</th>
                    <th className="text-left px-6 py-3 text-[#8B3055]/60 text-xs tracking-widest uppercase font-light">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((p, i) => (
                    <tr key={p.name} className={i < topProducts.length - 1 ? 'border-b border-[#F2C4CE]/30 hover:bg-[#FDF0F3]/50 transition-colors' : 'hover:bg-[#FDF0F3]/50 transition-colors'}>
                      <td className="px-6 py-4 text-[#2C1A22] text-sm font-medium">{p.name}</td>
                      <td className="px-6 py-4 text-[#2C1A22] text-sm font-light">{p.sold}</td>
                      <td className="px-6 py-4 text-[#2C1A22] text-sm font-medium">{p.revenue}</td>
                      <td className="px-6 py-4">
                        <span className={p.stock <= 10
                          ? 'bg-[#FCEBEB] text-[#A32D2D] text-xs px-3 py-1 rounded-full font-medium'
                          : p.stock <= 30
                            ? 'bg-[#FAEEDA] text-[#854F0B] text-xs px-3 py-1 rounded-full font-medium'
                            : 'bg-[#EAF3DE] text-[#3B6D11] text-xs px-3 py-1 rounded-full font-medium'}>
                          {p.stock} left
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}