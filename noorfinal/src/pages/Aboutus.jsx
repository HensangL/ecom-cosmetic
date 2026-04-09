import React from 'react'

const values = [
  {
    title: 'Clean Ingredients',
    desc: 'Every formula is crafted with skin-safe, ethically sourced ingredients — nothing harmful, ever.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Cruelty Free',
    desc: 'We never test on animals. Our products are certified cruelty-free and always will be.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: 'Sustainably Made',
    desc: 'From packaging to production, we are committed to reducing our footprint on this beautiful planet.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0" />
        <path d="M3.6 9h16.8M3.6 15h16.8" />
        <path d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    title: 'Made for Every Woman',
    desc: 'Beauty has no single face. Noor celebrates every skin tone, every texture, every story.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.85" />
      </svg>
    ),
  },
]

const stats = [
  { number: '2018', label: 'Founded' },
  { number: '40+', label: 'Products' },
  { number: '120K+', label: 'Happy Customers' },
  { number: '100%', label: 'Cruelty Free' },
]

const team = [
  { name: 'Layla Hassan', role: 'Founder & CEO', initials: 'LH' },
  { name: 'Sara Al-Amin', role: 'Head of Formulations', initials: 'SA' },
  { name: 'Nadia Karimi', role: 'Creative Director', initials: 'NK' },
]

export default function Aboutus() {
  return (
    <main
      className="bg-[#FDF0F3] min-h-screen"
      style={{ fontFamily: "'Jost', sans-serif" }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 md:px-20 py-24 md:py-36 text-center">
        {/* Decorative background circles */}
        <div className="absolute -top-20 -left-20 w-[320px] h-80 rounded-full bg-[#F2C4CE]/30 pointer-events-none" />
        <div className="absolute -bottom-15 -right-15 w-65 h-65 rounded-full bg-[#D4AF7A]/15 pointer-events-none" />

        <p className="text-[#D4AF7A] text-[11px] tracking-[0.35em] uppercase font-normal mb-4">
          Our Story
        </p>
        <h1
          className="text-[#8B3055] text-5xl md:text-7xl font-light italic leading-tight mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Beauty rooted in <br />
          <span className="not-italic font-light text-[#D4537E]">meaning.</span>
        </h1>
        <p className="text-[#2C1A22]/70 text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto tracking-wide">
          Noor — the Arabic word for <em>light</em> — was born from a simple belief: that
          every woman deserves cosmetics that honour her skin, her values, and her radiance.
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <span className="h-px w-16 bg-[#D4AF7A]/50" />
          <span className="text-[#D4AF7A] text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>✦</span>
          <span className="h-px w-16 bg-[#D4AF7A]/50" />
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-[#8B3055] px-6 md:px-20 py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p
                className="text-[#D4AF7A] text-4xl font-light italic"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {s.number}
              </p>
              <p className="text-[#F2C4CE] text-[11px] tracking-[0.2em] uppercase font-light mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 md:px-20 py-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#D4AF7A] text-[11px] tracking-[0.35em] uppercase font-normal mb-4">
              How it began
            </p>
            <h2
              className="text-[#8B3055] text-4xl md:text-5xl font-light italic leading-snug mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              A kitchen, a dream, <br /> and a lot of rose water.
            </h2>
            <p className="text-[#2C1A22]/65 text-sm font-light leading-relaxed tracking-wide mb-4">
              Noor began in 2018 when our founder Layla Hassan — frustrated by cosmetics that
              never quite matched her skin tone or respected her values — started experimenting
              with formulas in her kitchen. What started as a passion project became a
              community.
            </p>
            <p className="text-[#2C1A22]/65 text-sm font-light leading-relaxed tracking-wide">
              Today, Noor is carried in homes across the world. But our heart remains the same:
              luxurious, conscious beauty made for real women living real lives.
            </p>
          </div>

          {/* Decorative card */}
          <div className="relative">
            <div className="bg-[#F2C4CE]/40 rounded-2xl p-10 border border-[#D4AF7A]/20 text-center">
              <p
                className="text-[#8B3055] text-2xl italic font-light leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                "We did not set out to build a brand. We set out to build something
                that felt like <em>us</em>."
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#8B3055] flex items-center justify-center text-[#F2C4CE] text-xs font-medium">
                  LH
                </div>
                <div className="text-left">
                  <p className="text-[#8B3055] text-sm font-medium">Layla Hassan</p>
                  <p className="text-[#D4537E] text-xs font-light tracking-wide">Founder & CEO</p>
                </div>
              </div>
            </div>
            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-[#D4AF7A]/20 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full bg-[#D4537E]/15 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white px-6 md:px-20 py-24 border-y border-[#F2C4CE]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#D4AF7A] text-[11px] tracking-[0.35em] uppercase font-normal mb-3">
              What we stand for
            </p>
            <h2
              className="text-[#8B3055] text-4xl md:text-5xl font-light italic"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Our values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="flex gap-5 p-6 rounded-2xl border border-[#F2C4CE]/60 hover:border-[#D4AF7A]/50 hover:bg-[#FDF0F3] transition-all duration-300"
              >
                <div className="shrink-0 w-11 h-11 rounded-full bg-[#F2C4CE]/60 flex items-center justify-center text-[#8B3055]">
                  {v.icon}
                </div>
                <div>
                  <h3
                    className="text-[#8B3055] text-lg font-light italic mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-[#2C1A22]/60 text-sm font-light leading-relaxed tracking-wide">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 md:px-20 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#D4AF7A] text-[11px] tracking-[0.35em] uppercase font-normal mb-3">
            The faces behind Noor
          </p>
          <h2
            className="text-[#8B3055] text-4xl md:text-5xl font-light italic mb-16"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Meet the team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 rounded-full bg-[#F2C4CE]/60 border-2 border-[#D4AF7A]/30 flex items-center justify-center text-[#8B3055] text-xl font-light italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {member.initials}
                </div>
                <div>
                  <p className="text-[#2C1A22] text-base font-medium">{member.name}</p>
                  <p className="text-[#D4537E] text-xs font-light tracking-widest uppercase mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#8B3055] px-6 md:px-20 py-20 text-center">
        <p className="text-[#D4AF7A] text-[11px] tracking-[0.35em] uppercase font-normal mb-4">
          Join the Noor family
        </p>
        <h2
          className="text-[#FDF0F3] text-4xl md:text-5xl font-light italic mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Ready to find your glow?
        </h2>
        <p className="text-[#F2C4CE] text-sm font-light tracking-wide mb-10 max-w-md mx-auto">
          Explore our full collection of clean, luxurious cosmetics made with love and intention.
        </p>
        <a
          href="#"
          className="inline-block bg-[#D4AF7A] text-[#2C1A22] text-[11px] tracking-[0.25em] uppercase font-medium px-10 py-4 rounded-full hover:bg-[#F2C4CE] hover:text-[#8B3055] transition-all duration-300"
        >
          Shop the Collection
        </a>
      </section>

    </main>
  )
}