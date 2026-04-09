import React, { useState } from 'react'

const colors = {
  petal: '#FDF0F3',
  blush: '#F2C4CE',
  rose: '#D4537E',
  berry: '#8B3055',
  champagne: '#D4AF7A',
  noir: '#2C1A22',
}

const shopLinks = ['New Arrivals', 'Skincare', 'Makeup', 'Lip Colour', 'Eye Palettes', 'Gift Sets', 'Sale']
const helpLinks = ['Find a Store', 'Track Order', 'Shipping Info', 'Returns & Refunds', 'FAQ']
const companyLinks = ['About Us', 'Sustainability', 'Careers', 'Press', 'Affiliates']

const socials = [
  { label: 'Instagram', handle: '@noorbeauty', icon: '◈' },
  { label: 'TikTok', handle: '@noor.beauty', icon: '◇' },
  { label: 'Pinterest', handle: 'Noor Beauty', icon: '◉' },
]

const badges = [
  { icon: '🌱', text: 'Vegan' },
  { icon: '🐰', text: 'Cruelty‑Free' },
  { icon: '♻️', text: 'Sustainable' },
  { icon: '🧪', text: 'Dermatologist Tested' },
]

function FooterLink({ children }) {
  const [hovered, setHovered] = useState(false)
  return (
    <li>
      <a
        href="#"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          fontSize: 12,
          color: hovered ? colors.champagne : 'rgba(253,240,243,0.42)',
          textDecoration: 'none',
          letterSpacing: '0.06em',
          fontWeight: 300,
          transition: 'color 0.22s, letter-spacing 0.22s',
          display: 'inline-block',
          letterSpacing: hovered ? '0.12em' : '0.06em',
        }}
      >
        {children}
      </a>
    </li>
  )
}

export default function Footer() {
  return (
    <footer style={{
      fontFamily: "'Jost', 'Segoe UI', sans-serif",
      background: colors.noir,
      color: colors.petal,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        @keyframes drift {
          0%   { transform: translateX(0)   rotate(0deg);   opacity: 0.04; }
          50%  { transform: translateX(18px) rotate(8deg);  opacity: 0.07; }
          100% { transform: translateX(0)   rotate(0deg);   opacity: 0.04; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        .footer-col { animation: fadeUp 0.6s ease both; }
        .social-pill:hover { background: rgba(212,83,126,0.18) !important; border-color: rgba(212,83,126,0.5) !important; }
        .badge-item:hover { border-color: rgba(212,175,122,0.55) !important; background: rgba(212,175,122,0.07) !important; }
      `}</style>

      {/* Decorative drifting petals (pure CSS, aria-hidden) */}
      {['9%', '31%', '58%', '79%', '93%'].map((left, i) => (
        <span key={i} aria-hidden="true" style={{
          position: 'absolute',
          top: `${10 + i * 14}%`,
          left,
          fontSize: `${28 + i * 8}px`,
          animation: `drift ${6 + i * 1.4}s ease-in-out infinite`,
          animationDelay: `${i * 0.7}s`,
          pointerEvents: 'none',
          userSelect: 'none',
        }}>🌸</span>
      ))}

      {/* ── TOP STRIP: editorial wordmark ── */}
      <div style={{
        borderBottom: '1px solid rgba(253,240,243,0.07)',
        padding: '3.2rem 5rem 2.6rem',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Wordmark */}
        <div>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3rem, 6vw, 5.2rem)',
            fontWeight: 300,
            lineHeight: 0.92,
            letterSpacing: '-0.01em',
            color: colors.petal,
          }}>
            Noor
            <em style={{ color: colors.rose, fontStyle: 'italic', marginLeft: 6 }}>Beauty</em>
          </div>
          <div style={{
            fontSize: 10,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: colors.champagne,
            fontWeight: 400,
            marginTop: 8,
          }}>
            &amp; Cosmetics · Est. 2019
          </div>
        </div>

        {/* Social pills */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {socials.map(s => (
            <a
              key={s.label}
              href="#"
              className="social-pill"
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 18px', borderRadius: 40,
                border: '1px solid rgba(253,240,243,0.14)',
                background: 'rgba(255,255,255,0.03)',
                color: 'rgba(253,240,243,0.6)',
                textDecoration: 'none',
                fontSize: 11, letterSpacing: '0.09em',
                transition: 'all 0.22s',
              }}
            >
              <span style={{ fontSize: 14, color: colors.rose }}>{s.icon}</span>
              <span style={{ fontWeight: 300 }}>{s.handle}</span>
            </a>
          ))}
        </div>
      </div>

      {/* ── MAIN GRID ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.8fr 1fr 1fr 1fr',
        gap: '3rem',
        padding: '3.5rem 5rem',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Brand column */}
        <div className="footer-col" style={{ animationDelay: '0s' }}>
          <p style={{
            fontSize: 13, lineHeight: 1.82, fontWeight: 300,
            color: 'rgba(253,240,243,0.48)', maxWidth: '26ch', marginBottom: 28,
          }}>
            Clean beauty for every skin tone. Crafted with love, respect, and intention — because beauty is a right, not a privilege.
          </p>

          {/* Certification badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {badges.map(b => (
              <div key={b.text} className="badge-item" style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '5px 12px', borderRadius: 20,
                border: '1px solid rgba(253,240,243,0.1)',
                background: 'rgba(255,255,255,0.03)',
                fontSize: 10, letterSpacing: '0.1em',
                color: 'rgba(253,240,243,0.45)',
                transition: 'all 0.22s', cursor: 'default',
              }}>
                <span style={{ fontSize: 12 }}>{b.icon}</span>
                {b.text}
              </div>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {[
          { title: 'Shop', links: shopLinks, delay: '0.08s' },
          { title: 'Help', links: helpLinks, delay: '0.16s' },
          { title: 'Company', links: companyLinks, delay: '0.24s' },
        ].map(col => (
          <div key={col.title} className="footer-col" style={{ animationDelay: col.delay }}>
            <div style={{
              fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase',
              color: colors.champagne, fontWeight: 500, marginBottom: 20,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 18, height: 1, background: colors.champagne, display: 'inline-block', opacity: 0.5 }} />
              {col.title}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {col.links.map(l => <FooterLink key={l}>{l}</FooterLink>)}
            </ul>
          </div>
        ))}
      </div>

      {/* ── BOTTOM BAR ── */}
      <div style={{
        borderTop: '1px solid rgba(253,240,243,0.07)',
        margin: '0 5rem',
        padding: '1.6rem 0 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        position: 'relative',
        zIndex: 1,
      }}>
        <span style={{ fontSize: 11, color: 'rgba(253,240,243,0.28)', letterSpacing: '0.07em', fontWeight: 300 }}>
          © 2026 Noor Beauty &amp; Cosmetics. All rights reserved.
        </span>

        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          {['Privacy Policy', 'Terms of Use', 'Cookie Settings', 'Accessibility'].map(l => (
            <a key={l} href="#" style={{
              fontSize: 11, color: 'rgba(253,240,243,0.28)', textDecoration: 'none',
              letterSpacing: '0.07em', fontWeight: 300, transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = colors.rose}
              onMouseLeave={e => e.target.style.color = 'rgba(253,240,243,0.28)'}
            >{l}</a>
          ))}
        </div>

        <span style={{ fontSize: 11, color: colors.champagne, opacity: 0.45, letterSpacing: '0.1em' }}>
          Made with 🌸 by Noor
        </span>
      </div>
    </footer>
  )
}
