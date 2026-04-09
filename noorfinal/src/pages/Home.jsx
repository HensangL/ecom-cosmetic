import React, { useState } from 'react'

const colors = {
  petal: '#FDF0F3',
  blush: '#F2C4CE',
  rose: '#D4537E',
  berry: '#8B3055',
  champagne: '#D4AF7A',
  noir: '#2C1A22',
}

const featured = [
  {
    id: 1,
    name: 'Velvet Rose Lip Crème',
    shade: 'Berry Rush · Blush Petal',
    price: '$28.00',
    tag: 'New',
    tagColor: colors.rose,
    bg: `linear-gradient(145deg, #fde8ee 0%, #f2c4ce 100%)`,
    icon: '💄',
    stars: 5,
  },
  {
    id: 2,
    name: 'Champagne Glow Highlighter',
    shade: 'Gilded Dew · Solar Bliss',
    price: '$34.00',
    tag: 'Bestseller',
    tagColor: colors.champagne,
    tagText: colors.noir,
    bg: `linear-gradient(145deg, #ecdab6 0%, #fdf0f3 100%)`,
    icon: '✨',
    stars: 5,
  },
  {
    id: 3,
    name: 'Berry Noir Eye Palette',
    shade: '12 Shades · Matte & Shimmer',
    price: '$52.00',
    tag: 'Limited',
    tagColor: colors.berry,
    bg: `linear-gradient(145deg, #8b3055 0%, #d4537e 100%)`,
    icon: '🎨',
    stars: 4,
    dark: true,
  },
  {
    id: 4,
    name: 'Petal Skin Serum',
    shade: 'All Skin Types · 30ml',
    price: '$48.00',
    tag: 'New',
    tagColor: colors.rose,
    bg: `linear-gradient(145deg, #fdf0f3 0%, #f2c4ce 80%)`,
    icon: '🌸',
    stars: 5,
  },
]

const categories = [
  { label: 'Lip Colour', sub: '42 shades', icon: '💋', bg: `linear-gradient(160deg,#fde8ee,#e8a0b0)`, textColor: colors.berry },
  { label: 'Highlighter', sub: '18 shades', icon: '✨', bg: `linear-gradient(160deg,#ecdab6,#d4af7a)`, textColor: colors.noir },
  { label: 'Eye Palette', sub: '30 palettes', icon: '👁️', bg: `linear-gradient(160deg,#d4537e,#8b3055)`, textColor: colors.petal },
  { label: 'Skincare', sub: '25 products', icon: '🌿', bg: `linear-gradient(160deg,#2c1a22,#5a2d44)`, textColor: colors.petal },
]

const testimonials = [
  {
    text: 'The Velvet Rose lip crème is genuinely the most comfortable formula I\'ve worn. The Rose shade is breathtaking — I get compliments every time.',
    name: 'Aisha R.',
    role: 'Verified Buyer',
    avatar: '🌸',
    avatarBg: colors.blush,
  },
  {
    text: 'Champagne Glow isn\'t just a highlighter — it\'s a mood. I layer it over blush and it transforms everything. Will never buy from anyone else.',
    name: 'Meera T.',
    role: 'Verified Buyer',
    avatar: '✨',
    avatarBg: '#ecdab6',
  },
  {
    text: 'Clean ingredients + luxurious feel. The Berry Noir palette stayed on through a 12-hour day. My go-to brand for everything now.',
    name: 'Sofia K.',
    role: 'Verified Buyer',
    avatar: '💄',
    avatarBg: '#e8c8d8',
  },
]

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ color: i <= count ? colors.champagne : '#e0ccd4', fontSize: 13 }}>★</span>
      ))}
    </div>
  )
}

export default function Home() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [cart, setCart] = useState([])

  function addToCart(id) {
    setCart(prev => prev.includes(id) ? prev : [...prev, id])
  }

  return (
    <div style={{ fontFamily: "'Jost', 'Segoe UI', sans-serif", background: colors.petal, color: colors.noir, overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');
        @keyframes floatHero { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-14px) rotate(2deg)} }
        @keyframes marqueeScroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes morphBlob {
          0%{border-radius:50% 30% 60% 40%/40% 50% 60% 50%}
          50%{border-radius:30% 60% 40% 70%/60% 30% 70% 40%}
          100%{border-radius:60% 40% 30% 50%/50% 60% 40% 60%}
        }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        .hero-anim { animation: fadeUp 0.85s ease both; }
        .hero-anim-delay { animation: fadeUp 0.85s 0.2s ease both; }
        .prod-card-hover { transition: transform 0.3s, box-shadow 0.3s; }
        .prod-card-hover:hover { transform: translateY(-6px); box-shadow: 0 18px 44px rgba(139,48,85,0.16); }
        .cat-card-hover { transition: transform 0.3s, box-shadow 0.3s; }
        .cat-card-hover:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(139,48,85,0.2); }
        .btn-primary:hover { background: #8B3055 !important; transform: translateY(-2px); box-shadow: 0 10px 28px rgba(139,48,85,0.35) !important; }
        .btn-ghost:hover { border-color: #D4537E !important; color: #D4537E !important; }
        .add-btn:hover { background: #8B3055 !important; transform: scale(1.1); }
        .nav-link:hover { color: #D4537E !important; }
      `}</style>

      {/* ── HERO ── */}
      <section style={{
        minHeight: '92vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '5rem 5rem 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Blob bg */}
        <div style={{
          position: 'absolute', top: '-10%', right: '-5%',
          width: '65vw', height: '110vh',
          borderRadius: '50% 30% 60% 40% / 40% 50% 60% 50%',
          background: `radial-gradient(ellipse at 60% 40%, ${colors.blush} 0%, rgba(242,196,206,0.3) 60%, transparent 80%)`,
          animation: 'morphBlob 10s ease-in-out infinite alternate',
          zIndex: 0,
          pointerEvents: 'none',
        }} />

        {/* Text */}
        <div className="hero-anim" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ width: 38, height: 1, background: colors.champagne }} />
            <span style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.champagne, fontWeight: 500 }}>
              New Spring Collection
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3rem, 5.5vw, 5.2rem)',
            fontWeight: 300,
            lineHeight: 1.06,
            color: colors.berry,
            marginBottom: 24,
          }}>
            Beauty born<br />from{' '}
            <em style={{ fontStyle: 'italic', color: colors.rose }}>nature's</em>
            <br />palette
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.85, color: '#6a4a55', maxWidth: '38ch', marginBottom: 36, fontWeight: 300 }}>
            Luxuriously crafted cosmetics that celebrate every skin tone — from the softest petal blush to the deepest berry night.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{
              padding: '13px 36px', borderRadius: 40,
              background: colors.rose, color: '#fff', border: 'none', cursor: 'pointer',
              fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
              boxShadow: '0 6px 24px rgba(212,83,126,0.3)', transition: 'all 0.25s',
            }}>
              Explore Collection
            </button>
            <button className="btn-ghost" style={{
              padding: '13px 34px', borderRadius: 40,
              background: 'transparent', color: colors.berry,
              border: `1.5px solid ${colors.blush}`, cursor: 'pointer',
              fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
              transition: 'all 0.25s',
            }}>
              Our Story
            </button>
          </div>
        </div>

        {/* Visual ring */}
        <div className="hero-anim-delay" style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            width: 'clamp(260px, 34vw, 440px)',
            height: 'clamp(260px, 34vw, 440px)',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${colors.blush} 0%, ${colors.petal} 60%, rgba(212,175,122,0.3) 100%)`,
            boxShadow: `0 30px 80px rgba(139,48,85,0.18), inset 0 0 60px rgba(255,255,255,0.6)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', inset: -12, borderRadius: '50%',
              border: `1px solid rgba(212,83,126,0.18)`,
            }} />
            <span style={{ fontSize: 'clamp(5rem, 9vw, 7.5rem)', animation: 'floatHero 5s ease-in-out infinite', display: 'block' }}>🌸</span>
            {/* Badges */}
            <div style={{
              position: 'absolute', top: '16%', right: '-8%',
              background: colors.noir, color: colors.petal,
              padding: '7px 16px', borderRadius: 40,
              fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>Cruelty Free</div>
            <div style={{
              position: 'absolute', bottom: '20%', left: '-10%',
              background: colors.champagne, color: colors.noir,
              padding: '7px 16px', borderRadius: 40,
              fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>✦ New Arrivals</div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: colors.berry, overflow: 'hidden', padding: '14px 0', display: 'flex' }}>
        <div style={{ display: 'flex', gap: 48, whiteSpace: 'nowrap', animation: 'marqueeScroll 18s linear infinite' }}>
          {[...Array(2)].flatMap(() =>
            ['Clean Beauty', 'Vegan Formulas', 'Cruelty Free', 'Sustainable Packaging', 'Dermatologist Tested', 'Spring Collection'].map((t, i) => (
              <span key={t + i} style={{ fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.petal, fontWeight: 300, flexShrink: 0 }}>
                {t}<span style={{ color: colors.champagne, margin: '0 16px' }}>✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <section style={{ padding: '6rem 5rem', background: '#fff8f9' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.champagne, fontWeight: 500, marginBottom: 8 }}>Shop by Category</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 300, color: colors.berry }}>
            Find your <em style={{ fontStyle: 'italic', color: colors.rose }}>ritual</em>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, maxWidth: 1100, margin: '0 auto' }}>
          {categories.map(cat => (
            <div key={cat.label} className="cat-card-hover" style={{
              borderRadius: 20, overflow: 'hidden', cursor: 'pointer',
              aspectRatio: '3/4', background: cat.bg, position: 'relative',
            }}>
              <span style={{ fontSize: 48, display: 'block', textAlign: 'center', paddingTop: '2.5rem' }}>{cat.icon}</span>
              <div style={{ position: 'absolute', bottom: 24, left: 22, right: 22 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: cat.textColor }}>
                  {cat.label}
                </div>
                <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: cat.textColor, opacity: 0.7, marginTop: 3 }}>
                  {cat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section style={{ padding: '6rem 5rem', background: colors.petal }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', maxWidth: 1100, margin: '0 auto 3rem' }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.champagne, fontWeight: 500, marginBottom: 8 }}>Hand Picked</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 300, color: colors.berry }}>
              Featured <em style={{ fontStyle: 'italic', color: colors.rose }}>Products</em>
            </h2>
          </div>
          <a href="#" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.rose, textDecoration: 'none', borderBottom: `1px solid ${colors.blush}`, paddingBottom: 2, fontWeight: 400 }}>
            View All →
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, maxWidth: 1100, margin: '0 auto' }}>
          {featured.map(p => (
            <div key={p.id} className="prod-card-hover" style={{ borderRadius: 18, overflow: 'hidden', background: '#fff', cursor: 'pointer', position: 'relative' }}>
              <div style={{ height: 220, background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', fontSize: 72 }}>
                {p.icon}
                <div style={{
                  position: 'absolute', top: 14, left: 14,
                  background: p.tagColor, color: p.tagText || '#fff',
                  fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
                  padding: '4px 12px', borderRadius: 20, fontWeight: 500,
                }}>{p.tag}</div>
              </div>
              <div style={{ padding: '16px 18px' }}>
                <Stars count={p.stars} />
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 400, color: colors.noir, margin: '6px 0 4px' }}>{p.name}</div>
                <div style={{ fontSize: 11, color: '#9a6070', letterSpacing: '0.08em', marginBottom: 14 }}>{p.shade}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 15, fontWeight: 500, color: colors.berry }}>{p.price}</span>
                  <button
                    className="add-btn"
                    onClick={() => addToCart(p.id)}
                    style={{
                      width: 34, height: 34, borderRadius: '50%',
                      background: cart.includes(p.id) ? colors.berry : colors.rose,
                      border: 'none', cursor: 'pointer', color: '#fff',
                      fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.2s',
                    }}
                  >
                    {cart.includes(p.id) ? '✓' : '+'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── RITUAL BANNER ── */}
      <section style={{
        background: colors.noir,
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        alignItems: 'center', gap: '4rem',
        padding: '6rem 5rem',
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.champagne, fontWeight: 500, marginBottom: 10 }}>The Method</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 300, color: colors.petal, lineHeight: 1.12, marginBottom: 16 }}>
            Your daily <em style={{ fontStyle: 'italic', color: colors.blush }}>beauty ritual</em>
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.85, color: 'rgba(253,240,243,0.6)', maxWidth: '38ch', marginBottom: 32, fontWeight: 300 }}>
            Designed to be layered and loved. Every product works in harmony — a complete ritual from first light to twilight.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {['Prep & Prime your canvas', 'Colour & Define with intention', 'Set & Illuminate to last all day'].map((step, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  border: `1px solid ${colors.champagne}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, color: colors.champagne, letterSpacing: '0.08em', flexShrink: 0,
                }}>0{i + 1}</div>
                <span style={{ fontSize: 13, color: 'rgba(253,240,243,0.78)', letterSpacing: '0.06em' }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {[
            { icon: '🌸', label: 'Hydrate', span: true, bg: 'rgba(212,83,126,0.15)' },
            { icon: '✨', label: 'Glow', bg: 'rgba(212,175,122,0.14)' },
            { icon: '💋', label: 'Colour', bg: 'rgba(242,196,206,0.1)' },
          ].map(t => (
            <div key={t.label} style={{
              borderRadius: 16,
              background: t.bg,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: '2rem 1rem', gap: 10,
              fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'rgba(253,240,243,0.65)',
              gridRow: t.span ? 'span 2' : undefined,
            }}>
              <span style={{ fontSize: 36 }}>{t.icon}</span>
              {t.label}
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: '#fff8f9', padding: '6rem 5rem', textAlign: 'center' }}>
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.champagne, fontWeight: 500, marginBottom: 8 }}>Customer Love</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 300, color: colors.berry }}>
            What they're <em style={{ fontStyle: 'italic', color: colors.rose }}>saying</em>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, maxWidth: 1000, margin: '0 auto' }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: 18, padding: '28px 26px',
              border: `1px solid rgba(242,196,206,0.5)`, textAlign: 'left', position: 'relative',
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 52, lineHeight: 1, color: colors.blush, position: 'absolute', top: 14, right: 20 }}>"</div>
              <p style={{ fontSize: 13.5, lineHeight: 1.78, color: '#6a4a55', fontWeight: 300, marginBottom: 18 }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: t.avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: colors.noir, letterSpacing: '0.06em' }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: '#9a6070', letterSpacing: '0.06em' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{
        background: `linear-gradient(135deg, ${colors.blush} 0%, ${colors.petal} 100%)`,
        textAlign: 'center', padding: '5.5rem 2rem',
      }}>
        <div style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: colors.berry, fontWeight: 500, opacity: 0.7, marginBottom: 10 }}>Stay in the loop</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 300, color: colors.berry, marginBottom: 12 }}>
          First to know, <em style={{ fontStyle: 'italic', color: colors.rose }}>first to glow</em>
        </h2>
        <p style={{ fontSize: 14, color: '#7a4a5a', fontWeight: 300, lineHeight: 1.7, marginBottom: 28 }}>
          New arrivals, exclusive drops, and beauty rituals — delivered to your inbox.
        </p>
        {subscribed ? (
          <div style={{ fontSize: 15, color: colors.berry, fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontStyle: 'italic' }}>
            ✦ Welcome to the Noor family
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10, maxWidth: 420, margin: '0 auto' }}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                flex: 1, padding: '13px 20px', borderRadius: 40,
                border: `1.5px solid rgba(212,83,126,0.25)`, background: 'rgba(255,255,255,0.8)',
                fontFamily: 'inherit', fontSize: 13, color: colors.noir,
                outline: 'none',
              }}
            />
            <button
              onClick={() => email && setSubscribed(true)}
              className="btn-primary"
              style={{
                padding: '13px 24px', borderRadius: 40,
                background: colors.rose, color: '#fff', border: 'none', cursor: 'pointer',
                fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
                transition: 'all 0.25s', whiteSpace: 'nowrap',
              }}
            >
              Join Now
            </button>
          </div>
        )}
      </section>

    </div>
  )
}
