'use client'
import Image from 'next/image'
import { useState } from 'react'

const NAV = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

const SKILLS = {
  Frontend: ['React.js', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'Redux', 'Zustand', 'TanStack Query', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  Backend: ['Node.js', 'Express.js', 'REST API', 'JWT Auth', 'Stripe', 'Clerk Auth'],
  Database: ['MongoDB', 'Mongoose', 'Schema Design'],
  'DevOps & Cloud': ['AWS', 'Docker', 'Vercel', 'CI/CD', 'Git', 'GitHub'],
}

const EXPERIENCE = [
  {
    title: 'Full Stack Developer (MERN Stack)',
    company: 'Proxify',
    period: 'May 2021 – Nov 2025',
    location: 'Remote · United Kingdom',
    bullets: [
      'Developed 5+ production full-stack apps using MERN Stack & TypeScript serving thousands of users.',
      'Built scalable REST APIs with JWT auth — cutting API bugs by ~35% through standardized patterns.',
      'Implemented Redux & Zustand for state management; TanStack Query for server-state syncing.',
      'Designed responsive UIs with Tailwind CSS & Next.js improving cross-device compatibility.',
      'Collaborated in remote Agile team across time zones via Git workflows and sprint planning.',
    ],
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'TechSolutions',
    period: '2023 – 2024',
    location: 'Sahiwal, Pakistan',
    bullets: [
      'Built React/Next.js frontends and Node.js/Express.js APIs for e-commerce and business platforms.',
      'Hands-on experience with AWS deployment, Docker containerization, and MongoDB integration.',
    ],
  },
]

const PROJECTS = [
  {
    name: 'QuickCart',
    desc: 'Full-Stack E-Commerce Platform',
    tech: ['MERN Stack', 'Stripe', 'Clerk', 'Cloudinary', 'Vercel'],
    link: 'https://quick-cart-new-jzmw.vercel.app/',
    bullets: [
      'Production MERN stack e-commerce with cart, Stripe payments & admin dashboard.',
      'MongoDB for data, Cloudinary for images, dynamic search/filtering for better UX.',
      'Deployed on Vercel with CI/CD pipeline for zero-downtime releases.',
    ],
    color: '#1a3a5c',
  },
  {
    name: 'WeatherNow',
    desc: 'Real-Time Weather Tracking App',
    tech: ['React', 'Vite', 'MongoDB', 'TanStack Query', 'Geolocation'],
    link: 'https://weather-app-two-ochre.vercel.app/',
    bullets: [
      'Live weather data by GPS — temperature, humidity, wind speed with hourly forecasts.',
      'TanStack Query for efficient caching, reducing API calls & improving responsiveness.',
    ],
    color: '#1a3a4a',
  },
]

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0f1e]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold gradient-text">MTM</span>
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {NAV.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} className="nav-link text-sm font-medium">{n}</a>
            ))}
          </div>
          <a href="mailto:mtayyabmaqsood477@gmail.com"
            className="hidden md:block px-5 py-2 rounded-full text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #1F4E79, #2E75B6)' }}>
            Hire Me
          </a>
          {/* Mobile menu */}
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0d1526] px-6 py-4 flex flex-col gap-4 border-t border-white/5">
            {NAV.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-slate-300 hover:text-blue-400 font-medium">{n}</a>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="about" className="min-h-screen flex items-center pt-20">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="animate-fadeInUp">
            <p className="text-blue-400 font-semibold tracking-widest text-sm mb-4 uppercase">
              Full Stack Developer · MERN Stack
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Muhammad<br />
              <span className="gradient-text">Tayyab</span><br />
              Maqsood
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
              4+ years building production-grade web apps with React, Next.js, Node.js & MongoDB.
              Stripe payments, CI/CD, remote Agile teams — I ship code that works at scale.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="https://quick-cart-new-jzmw.vercel.app/" target="_blank"
                className="px-6 py-3 rounded-full font-semibold text-white transition-transform hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #1F4E79, #2E75B6)' }}>
                View Projects ↗
              </a>
              <a href="https://github.com/mtayyabmaqsood-mehra" target="_blank"
                className="px-6 py-3 rounded-full font-semibold border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 transition">
                GitHub
              </a>
            </div>
            {/* Stats */}
            <div className="flex gap-8">
              {[['4+', 'Years Exp'], ['5+', 'Projects'], ['2', 'Live Apps']].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl font-extrabold gradient-text">{n}</div>
                  <div className="text-slate-500 text-xs">{l}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Photo */}
          <div className="flex justify-center">
            <div className="relative animate-float">
              <div className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
                style={{ background: 'radial-gradient(circle, #2E75B6, #1F4E79)' }} />
              <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-3xl overflow-hidden border-2 border-blue-500/30"
                style={{ boxShadow: '0 0 60px rgba(46,117,182,0.3)' }}>
                <Image src="/tayyab.png" alt="Muhammad Tayyab Maqsood"
                  fill style={{ objectFit: 'cover', objectPosition: 'center top' }} priority />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 -right-4 card-glow rounded-2xl px-4 py-3 text-center">
                <div className="text-green-400 font-bold text-sm">🟢 Open to Work</div>
                <div className="text-slate-400 text-xs">Remote & Onsite</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── SKILLS ── */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white mb-2">Technical <span className="gradient-text">Skills</span></h2>
        <p className="text-slate-400 mb-10">Technologies I work with daily</p>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(SKILLS).map(([cat, skills]) => (
            <div key={cat} className="card-glow rounded-2xl p-6">
              <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wider mb-4">{cat}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(s => <span key={s} className="skill-badge">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white mb-2">Work <span className="gradient-text">Experience</span></h2>
        <p className="text-slate-400 mb-10">My professional journey</p>
        <div className="space-y-6">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="card-glow rounded-2xl p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-white font-bold text-xl">{exp.title}</h3>
                  <p className="text-blue-400 font-semibold">{exp.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-300 text-sm font-medium">{exp.period}</p>
                  <p className="text-slate-500 text-sm">{exp.location}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                    <span className="text-blue-400 mt-1 flex-shrink-0">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* ── PROJECTS ── */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white mb-2">Key <span className="gradient-text">Projects</span></h2>
        <p className="text-slate-400 mb-10">Production-deployed applications</p>
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <div key={i} className="card-glow rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-white font-extrabold text-xl">{p.name}</h3>
                    <p className="text-slate-400 text-sm">{p.desc}</p>
                  </div>
                  <a href={p.link} target="_blank"
                    className="text-blue-400 hover:text-blue-300 text-2xl transition">↗</a>
                </div>
                <div className="flex flex-wrap gap-2 my-4">
                  {p.tech.map(t => <span key={t} className="skill-badge text-xs">{t}</span>)}
                </div>
                <ul className="space-y-2 mb-6">
                  {p.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-slate-400 text-sm">
                      <span className="text-blue-400 flex-shrink-0">▸</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
              <a href={p.link} target="_blank"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-white font-semibold text-sm transition group">
                View Live App
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* ── CONTACT ── */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-2">Get In <span className="gradient-text">Touch</span></h2>
        <p className="text-slate-400 mb-10 max-w-lg mx-auto">
          Open to remote and onsite opportunities. Let's build something great together.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a href="mailto:mtayyabmaqsood477@gmail.com"
            className="px-8 py-4 rounded-full font-semibold text-white transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #1F4E79, #2E75B6)' }}>
            ✉ mtayyabmaqsood477@gmail.com
          </a>
          <a href="https://linkedin.com/in/muhammad-tayyab-maqsood-aa0294330" target="_blank"
            className="px-8 py-4 rounded-full font-semibold border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 transition">
            LinkedIn ↗
          </a>
          <a href="https://github.com/mtayyabmaqsood-mehra" target="_blank"
            className="px-8 py-4 rounded-full font-semibold border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 transition">
            GitHub ↗
          </a>
        </div>
        <div className="flex justify-center gap-2 text-slate-500 text-sm">
          <span>📍 Sahiwal, Pakistan</span>
          <span>·</span>
          <span>📞 +92 320 7319776</span>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-6 text-center text-slate-600 text-sm">
        © 2025 Muhammad Tayyab Maqsood · Built with Next.js & Tailwind CSS
      </footer>
    </div>
  )
}
