import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const [role, setRole] = useState('user')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (role === 'admin') {
      if (email === 'admin' && password === 'admin') {
        navigate('/dashboard')
      } else {
        setError('Invalid admin credentials. Please try again.')
      }
      return
    }

    // user login logic here
    console.log({ role, email, password, remember })
  }

  return (
    <main
      className="min-h-screen bg-[#FDF0F3] flex items-center justify-center px-4 py-16"
      style={{ fontFamily: "'Jost', sans-serif" }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&family=Jost:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      <div className="pointer-events-none fixed top-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[#F2C4CE]/30" />
      <div className="pointer-events-none fixed bottom-[-80px] right-[-80px] w-[320px] h-[320px] rounded-full bg-[#D4AF7A]/15" />

      <div className="w-full max-w-md relative">

        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/">
            <span
              className="block text-[#8B3055] text-6xl font-light italic leading-none"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Noor
            </span>
            <span className="block text-[#D4AF7A] text-xs tracking-[0.35em] uppercase mt-2 font-normal">
              Beauty & Cosmetics
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white border border-[#F2C4CE] rounded-2xl px-8 py-10 shadow-sm">

          {/* Role Toggle */}
          <div className="flex rounded-xl overflow-hidden border border-[#F2C4CE] mb-8">
            <button
              onClick={() => { setRole('user'); setError('') }}
              className={role === 'user'
                ? 'flex-1 py-3 text-sm tracking-widest uppercase font-medium transition-all duration-200 bg-[#8B3055] text-[#FDF0F3]'
                : 'flex-1 py-3 text-sm tracking-widest uppercase font-light transition-all duration-200 bg-white text-[#8B3055] hover:bg-[#FDF0F3]'}
            >
              Customer
            </button>
            <button
              onClick={() => { setRole('admin'); setError('') }}
              className={role === 'admin'
                ? 'flex-1 py-3 text-sm tracking-widest uppercase font-medium transition-all duration-200 bg-[#8B3055] text-[#FDF0F3]'
                : 'flex-1 py-3 text-sm tracking-widest uppercase font-light transition-all duration-200 bg-white text-[#8B3055] hover:bg-[#FDF0F3]'}
            >
              Admin
            </button>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1
              className="text-[#8B3055] text-4xl font-light italic leading-snug"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {role === 'admin' ? 'Admin Portal' : 'Welcome back'}
            </h1>
            <p className="text-[#2C1A22]/60 text-sm font-light tracking-wide mt-1.5">
              {role === 'admin'
                ? 'Sign in to manage your store'
                : 'Sign in to your Noor account'}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-3 bg-[#FCEBEB] border border-[#F09595] rounded-xl px-4 py-3.5 mb-6">
              <svg className="w-5 h-5 text-[#A32D2D] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-[#A32D2D] text-sm font-light tracking-wide">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email / Username */}
            <div>
              <label className="block text-[#8B3055] text-xs tracking-[0.2em] uppercase font-medium mb-2">
                {role === 'admin' ? 'Username' : 'Email Address'}
              </label>
              <div className="flex items-center gap-3 border border-[#F2C4CE] rounded-xl px-4 py-3.5 focus-within:border-[#D4537E] transition-colors duration-200 bg-[#FDF0F3]/50">
                <svg className="w-5 h-5 text-[#D4537E] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  {role === 'admin' ? (
                    <>
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </>
                  ) : (
                    <>
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </>
                  )}
                </svg>
                <input
                  type={role === 'admin' ? 'text' : 'email'}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'admin' ? 'Enter username' : 'you@example.com'}
                  className="flex-1 bg-transparent outline-none text-base text-[#2C1A22] placeholder-[#D4537E]/40 font-light tracking-wide"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#8B3055] text-xs tracking-[0.2em] uppercase font-medium mb-2">
                Password
              </label>
              <div className="flex items-center gap-3 border border-[#F2C4CE] rounded-xl px-4 py-3.5 focus-within:border-[#D4537E] transition-colors duration-200 bg-[#FDF0F3]/50">
                <svg className="w-5 h-5 text-[#D4537E] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent outline-none text-base text-[#2C1A22] placeholder-[#D4537E]/40 font-light tracking-widest"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#8B3055]/50 hover:text-[#D4537E] transition-colors flex-shrink-0"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <div
                  onClick={() => setRemember(!remember)}
                  className={remember
                    ? 'w-5 h-5 rounded border-2 border-[#8B3055] bg-[#8B3055] flex items-center justify-center transition-all duration-200'
                    : 'w-5 h-5 rounded border-2 border-[#F2C4CE] bg-white flex items-center justify-center transition-all duration-200 group-hover:border-[#D4537E]'}
                >
                  {remember && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span className="text-[#2C1A22]/70 text-sm font-light tracking-wide">Remember me</span>
              </label>
              <a href="#" className="text-[#D4537E] text-sm font-light tracking-wide hover:text-[#8B3055] transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#8B3055] text-[#FDF0F3] text-sm tracking-[0.25em] uppercase font-medium py-4 rounded-xl hover:bg-[#D4537E] transition-all duration-300 mt-2"
            >
              {role === 'admin' ? 'Access Dashboard' : 'Sign In'}
            </button>

          </form>

          {/* Divider — hide for admin */}
          {role === 'user' && (
            <>
              <div className="flex items-center gap-4 my-6">
                <span className="flex-1 h-px bg-[#F2C4CE]" />
                <span className="text-[#D4AF7A] text-sm tracking-widest uppercase font-light">or</span>
                <span className="flex-1 h-px bg-[#F2C4CE]" />
              </div>

              <button className="w-full flex items-center justify-center gap-3 border border-[#F2C4CE] rounded-xl py-4 text-[#2C1A22] text-sm tracking-widest uppercase font-light hover:bg-[#FDF0F3] hover:border-[#D4AF7A] transition-all duration-200">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </button>

              <p className="text-center text-[#2C1A22]/60 text-sm font-light tracking-wide mt-6">
                Don't have an account?{' '}
                <Link to="/register" className="text-[#D4537E] hover:text-[#8B3055] transition-colors font-medium">
                  Create one
                </Link>
              </p>
            </>
          )}

          {/* Admin note */}
          {role === 'admin' && (
            <p className="text-center text-[#2C1A22]/50 text-sm font-light tracking-wide mt-6">
              Admin access is restricted. Contact support if you need help.
            </p>
          )}

        </div>

        {/* Back to store */}
        <p className="text-center text-[#8B3055]/50 text-xs tracking-widest uppercase mt-6 font-light">
          <Link to="/" className="hover:text-[#D4537E] transition-colors">← Back to store</Link>
        </p>

      </div>
    </main>
  )
}