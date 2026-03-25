'use client'

import { useEffect } from 'react'
import { motion, useAnimate } from 'framer-motion'
import Link from 'next/link'

// ─── TypeScript types ─────────────────────────
type TokenType = 'keyword' | 'fn' | 'string' | 'plain' | 'comment'

interface CodeLine {
  token: TokenType
  text: string
}

interface HeroContent {
  badge: string
  headline: [string, string]
  subheadline: string
  ctas: { label: string; href: string }[]
  leftPointerName: string
  rightPointerName: string
  skillPills: string[]
}

// ─────────────────────────────────────────────
//  ALL TEXT & CONTENT — edit freely
// ─────────────────────────────────────────────
const heroContent: HeroContent = {
  badge: '🚀 Learn. Build. Deploy.',
  headline: ['Become a', 'Full-Stack Developer'],
  subheadline:
    'Master modern web development — React, Node.js, databases, APIs, and beyond. Project‑based courses designed to take you from zero to job-ready.',
  ctas: [
    { label: 'Explore Courses', href: '/courses' },
    { label: 'Browse Tracks', href: '/tracks' },
  ],
  leftPointerName: 'You, coding',
  rightPointerName: 'Your stack',
  skillPills: [
    'React',
    'Next.js',
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'REST APIs',
    'MongoDB',
    'Git',
    'Python',
    'Data Analysis',
  ],
}

const codeLines: CodeLine[] = [
  { token: 'comment', text: '// your first component' },
  { token: 'keyword', text: 'import ' },
  { token: 'fn', text: 'React' },
  { token: 'plain', text: " from 'react'" },
  { token: 'plain', text: '' },
  { token: 'keyword', text: 'export default ' },
  { token: 'fn', text: 'function ' },
  { token: 'plain', text: 'Hero() {' },
  { token: 'keyword', text: '  return (' },
  { token: 'string', text: '    <div className="dream">' },
  { token: 'string', text: '      <YourFuture />' },
  { token: 'string', text: '    </div>' },
  { token: 'plain', text: '  )' },
  { token: 'plain', text: '}' },
]

// ─── Inline brand SVG icons ────────────────────
const ReactIcon = () => (
  <svg viewBox='-11.5 -10.23174 23 20.46348' width='36' height='36'>
    <circle cx='0' cy='0' r='2.05' fill='#61DAFB' />
    <g stroke='#61DAFB' strokeWidth='1' fill='none'>
      <ellipse rx='11' ry='4.2' />
      <ellipse rx='11' ry='4.2' transform='rotate(60)' />
      <ellipse rx='11' ry='4.2' transform='rotate(120)' />
    </g>
  </svg>
)

const NodeIcon = () => (
  <svg viewBox='0 0 256 289' width='32' height='32'>
    <path d='M128 0L0 72v144l128 72 128-72V72L128 0z' fill='#539E43' />
    <path d='M128 18l110 62v124l-110 62L18 204V80L128 18z' fill='#3C873A' />
    <text
      x='128'
      y='175'
      textAnchor='middle'
      fill='white'
      fontSize='100'
      fontFamily='Arial'
      fontWeight='bold'
    >
      N
    </text>
  </svg>
)

const NextIcon = () => (
  <svg viewBox='0 0 180 180' width='32' height='32'>
    <defs>
      <linearGradient id='ng' x1='0%' y1='0%' x2='100%' y2='100%'>
        <stop offset='0%' stopColor='#fff' />
        <stop offset='100%' stopColor='#888' />
      </linearGradient>
    </defs>
    <circle cx='90' cy='90' r='90' fill='#000' />
    <path
      d='M149 154.3L69.2 50H50v79.8h15.9V69.9l72.6 95.4a90.5 90.5 0 0 0 10.5-11z'
      fill='url(#ng)'
    />
    <rect x='114' y='50' width='16' height='80' fill='url(#ng)' />
  </svg>
)

const PgIcon = () => (
  <svg viewBox='0 0 50 50' width='32' height='32'>
    <ellipse cx='25' cy='12' rx='18' ry='8' fill='#336791' />
    <rect x='7' y='12' width='36' height='26' fill='#336791' />
    <ellipse cx='25' cy='38' rx='18' ry='8' fill='#4a90d9' />
    <ellipse cx='25' cy='12' rx='18' ry='8' fill='#4a90d9' />
    <text
      x='25'
      y='30'
      textAnchor='middle'
      fill='white'
      fontSize='14'
      fontFamily='Arial'
      fontWeight='bold'
    >
      PG
    </text>
  </svg>
)

const TSIcon = () => (
  <svg viewBox='0 0 400 400' width='32' height='32'>
    <rect width='400' height='400' rx='50' fill='#3178C6' />
    <path
      d='M87.7 200.7V217h52v148h36.9V217h52v-16.3c0-9 0-16.3-.4-16.5 0-.3-31.7-.4-70.2-.4l-70 .3v16.6z'
      fill='#fff'
    />
    <path
      d='M321.1 184.6c10.2 2.4 18 7 25 14.3 3.7 4 9.2 11 9.6 12.8.1.6-17.3 12.3-27.8 18.9-.4.2-2-1.4-3.6-4-5.2-7.4-10.5-10.6-18.8-11.2-12.1-.8-20 5.5-19.9 16 0 3.1.4 4.9 1.8 7.4 2.8 5.7 8 9.1 23 15.6 28.4 12.2 40.5 20.3 48.1 31.7 8.5 12.8 10.4 33.3 4.7 48.6-6.3 16.6-22 27.8-44.1 31.6-6.8 1.2-23 1-30.4-.3-16-3-31.3-11-40.6-21.3-3.7-4.2-10.9-15.3-10.4-16.1.2-.3 1.8-1.3 3.6-2.3l14.6-8.4 11.3-6.6 2.3 3.5c3.3 5 10.5 11.8 14.9 14.1 12.5 6.6 29.7 5.7 38.2-2 3.7-3.4 5.3-7 5.3-12.1 0-4.7-.6-6.8-3-10.3-3-4.5-9-8.3-26.4-15.9-19.8-8.6-28.3-13.9-36-22.1-4.5-4.9-8.7-12.8-10.4-19.7-1.5-6.3-1.9-17.6-.8-23.8 3.4-19.1 17.5-32.4 38.6-37 6.6-1.5 22.1-1 28.5.8z'
      fill='#fff'
    />
  </svg>
)

// ─── Pointer component ─────────────────────────
function Pointer({
  name,
  color = '#a855f7',
}: {
  name: string
  color?: string
}) {
  return (
    <div className='flex items-center gap-2'>
      <svg width='28' height='28' viewBox='0 0 28 28' fill='none'>
        <path
          d='M5.5 3L23 13.5L13.5 15.5L9 23L5.5 3Z'
          fill={color}
          stroke='white'
          strokeWidth='1.5'
          strokeLinejoin='round'
        />
      </svg>
      <div
        className='rounded-full px-3 py-1 text-sm font-semibold text-white shadow-lg'
        style={{ background: color }}
      >
        {name}
      </div>
    </div>
  )
}

// ─── Left Card: Browser-style code editor ──────
function EditorCard() {
  const tokenColors: Record<TokenType, string> = {
    keyword: '#c084fc',
    fn: '#67e8f9',
    string: '#86efac',
    plain: '#94a3b8',
    comment: '#64748b',
  }

  return (
    <div
      className='w-72 rounded-2xl overflow-hidden shadow-2xl'
      style={{
        border: '1px solid rgba(168,85,247,0.3)',
        background: 'linear-gradient(145deg,#0d0d1a,#111827)',
      }}
    >
      {/* Browser chrome bar */}
      <div className='flex items-center gap-1.5 px-4 py-3 bg-gray-900/80 border-b border-white/10'>
        <span className='w-3 h-3 rounded-full bg-red-500/90' />
        <span className='w-3 h-3 rounded-full bg-yellow-500/90' />
        <span className='w-3 h-3 rounded-full bg-green-500/90' />
        {/* fake URL bar */}
        <div className='ml-3 flex-1 h-5 rounded bg-white/10 flex items-center px-2 gap-1.5'>
          <svg
            width='8'
            height='8'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#6b7280'
            strokeWidth='2'
          >
            <rect x='3' y='11' width='18' height='11' rx='2' />
            <path d='M7 11V7a5 5 0 0 1 10 0v4' />
          </svg>
          <span className='text-[9px] text-gray-500 font-mono'>
            localhost:3000
          </span>
        </div>
        {/* React icon top-right */}
        <div className='ml-2 opacity-80'>
          <ReactIcon />
        </div>
      </div>

      {/* Line numbers + code */}
      <div className='flex text-xs font-mono leading-6 py-3'>
        {/* line numbers */}
        <div className='px-3 text-right text-gray-600 select-none min-w-[2rem]'>
          {codeLines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        {/* code */}
        <div className='px-2'>
          {codeLines.map((line, i) => (
            <div key={i}>
              {line.text === '' ? (
                <span>&nbsp;</span>
              ) : (
                <span style={{ color: tokenColors[line.token] }}>
                  {line.text}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Status bar */}
      <div className='flex items-center justify-between px-4 py-2 bg-purple-900/40 border-t border-purple-500/20'>
        <div className='flex items-center gap-1.5'>
          <span className='w-2 h-2 rounded-full bg-green-400 animate-pulse' />
          <span className='text-[10px] text-green-400 font-mono'>
            compiled ✓
          </span>
        </div>
        <span className='text-[10px] text-purple-300 font-mono'>
          TypeScript · JSX
        </span>
      </div>
    </div>
  )
}

// ─── Right Card: Tech Stack visual ─────────────
const stackTechs = [
  { icon: <ReactIcon />, name: 'React', level: 95, color: '#61DAFB' },
  { icon: <NodeIcon />, name: 'Node.js', level: 88, color: '#539E43' },
  { icon: <NextIcon />, name: 'Next.js', level: 82, color: '#ffffff' },
  { icon: <TSIcon />, name: 'TypeScript', level: 78, color: '#3178C6' },
  { icon: <PgIcon />, name: 'PostgreSQL', level: 70, color: '#4a90d9' },
]

function StackCard() {
  return (
    <div
      className='w-64 rounded-2xl overflow-hidden shadow-2xl'
      style={{
        border: '1px solid rgba(251,113,133,0.3)',
        background: 'linear-gradient(145deg,#0d0d1a,#111827)',
      }}
    >
      {/* Header */}
      <div className='px-4 py-3 bg-gray-900/80 border-b border-white/10 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <svg
            width='14'
            height='14'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#fb7185'
            strokeWidth='2'
          >
            <polyline points='16 18 22 12 16 6' />
            <polyline points='8 6 2 12 8 18' />
          </svg>
          <span className='text-xs font-semibold text-gray-300'>
            Tech Stack
          </span>
        </div>
        <span className='text-[10px] text-pink-400 font-mono bg-pink-500/10 px-2 py-0.5 rounded-full'>
          Full-Stack
        </span>
      </div>

      {/* Stack rows */}
      <div className='px-4 py-3 space-y-3'>
        {stackTechs.map(({ icon, name, level, color }) => (
          <div key={name} className='flex items-center gap-3'>
            <div className='w-8 h-8 flex items-center justify-center flex-shrink-0'>
              {icon}
            </div>
            <div className='flex-1 min-w-0'>
              <div className='flex justify-between items-center mb-1'>
                <span className='text-xs text-gray-300 font-medium'>
                  {name}
                </span>
                <span className='text-[10px] font-mono' style={{ color }}>
                  {level}%
                </span>
              </div>
              <div className='h-1.5 rounded-full bg-white/10 overflow-hidden'>
                <div
                  className='h-full rounded-full'
                  style={{
                    width: `${level}%`,
                    background: color,
                    opacity: 0.85,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className='px-4 py-2.5 bg-pink-900/20 border-t border-pink-500/20 flex items-center gap-2'>
        <span className='text-[10px] text-pink-300 font-mono'>
          8 career tracks available →
        </span>
      </div>
    </div>
  )
}

// ── Main Hero ──────────────────────────────────
export default function Hero() {
  const [leftCardScope, leftCardAnimate] = useAnimate()
  const [leftPointerScope, leftPointerAnimate] = useAnimate()
  const [rightCardScope, rightCardAnimate] = useAnimate()
  const [rightPointerScope, rightPointerAnimate] = useAnimate()

  useEffect(() => {
    leftCardAnimate([
      [leftCardScope.current, { opacity: 1 }, { duration: 0.5 }],
      [
        leftCardScope.current,
        { y: 0, x: 0 },
        { duration: 0.6, ease: 'easeOut' },
      ],
    ])
    leftPointerAnimate([
      [leftPointerScope.current, { opacity: 1 }, { duration: 0.5 }],
      [leftPointerScope.current, { y: 0, x: -100 }, { duration: 0.5 }],
      [
        leftPointerScope.current,
        { x: 0, y: [0, 16, 0] },
        { duration: 0.5, ease: 'easeInOut' },
      ],
    ])
    rightCardAnimate([
      [rightCardScope.current, { opacity: 1 }, { duration: 0.5, delay: 1.5 }],
      [
        rightCardScope.current,
        { y: 0, x: 0 },
        { duration: 0.6, ease: 'easeOut' },
      ],
    ])
    rightPointerAnimate([
      [
        rightPointerScope.current,
        { opacity: 1 },
        { duration: 0.5, delay: 1.5 },
      ],
      [rightPointerScope.current, { y: 0, x: 175 }, { duration: 0.5 }],
      [rightPointerScope.current, { x: 0, y: [0, 20, 0] }, { duration: 0.5 }],
    ])
  }, [
    leftCardAnimate,
    leftCardScope,
    leftPointerAnimate,
    leftPointerScope,
    rightCardAnimate,
    rightCardScope,
    rightPointerAnimate,
    rightPointerScope,
  ])

  return (
    <main className='py-24 overflow-x-clip relative'>
      {/* Ambient glow */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10
          [background:radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(168,85,247,0.07)_0%,transparent_70%)]
          dark:[background:radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(168,85,247,0.18)_0%,transparent_70%)]'
      />

      <div className='relative max-w-7xl mx-auto px-4'>
        {/* ── LEFT floating card ── */}
        <motion.div
          ref={leftCardScope}
          initial={{ opacity: 0, y: 100, x: -100 }}
          drag
          dragMomentum={false}
          className='absolute left-4 top-8 hidden xl:block cursor-grab active:cursor-grabbing z-10'
        >
          <EditorCard />
        </motion.div>

        {/* LEFT pointer */}
        <motion.div
          ref={leftPointerScope}
          initial={{ opacity: 0, y: 100, x: -200 }}
          className='absolute left-80 top-80 hidden xl:block pointer-events-none z-10'
        >
          <Pointer name={heroContent.leftPointerName} color='#a855f7' />
        </motion.div>

        {/* ── RIGHT floating card ── */}
        <motion.div
          ref={rightCardScope}
          initial={{ opacity: 0, y: 100, x: 100 }}
          drag
          dragMomentum={false}
          className='absolute right-4 top-4 hidden xl:block cursor-grab active:cursor-grabbing z-10'
        >
          <StackCard />
        </motion.div>

        {/* RIGHT pointer */}
        <motion.div
          ref={rightPointerScope}
          initial={{ opacity: 0, y: 100, x: 275 }}
          className='absolute right-80 -top-4 hidden xl:block pointer-events-none z-10'
        >
          <Pointer name={heroContent.rightPointerName} color='#fb7185' />
        </motion.div>

        {/* ── CENTRE content ── */}
        <div className='max-w-3xl mx-auto text-center'>
          <div className='flex justify-center'>
            <div className='inline-flex px-3 py-0.5 bg-linear-to-r from-purple-400 to-pink-400 rounded-full text-neutral-950 font-semibold text-sm'>
              {heroContent.badge}
            </div>
          </div>

          <h1 className='text-5xl md:text-7xl lg:text-8xl font-medium text-center mt-6 leading-tight text-gray-900 dark:text-white'>
            {heroContent.headline[0]}
            <br />
            <span className='bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
              {heroContent.headline[1]}
            </span>
          </h1>

          <p className='text-center text-lg md:text-xl text-gray-500 dark:text-white/50 mt-8 max-w-2xl mx-auto px-2 sm:px-0'>
            {heroContent.subheadline}
          </p>

          <div className='flex flex-row justify-center gap-3 items-center mt-8 flex-wrap'>
            {heroContent.ctas.map((cta, i) => (
              <Link key={cta.href} href={cta.href}>
                <button
                  className={`
                    px-6 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap
                    transition-all duration-200 cursor-pointer
                    ${
                      i === 0
                        ? 'bg-linear-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 shadow-lg shadow-purple-500/25'
                        : 'border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white/80 hover:border-gray-400 dark:hover:border-white/40 hover:text-gray-900 dark:hover:text-white bg-white dark:bg-white/5'
                    }
                  `}
                >
                  {cta.label}
                </button>
              </Link>
            ))}
          </div>

          {/* Decorative skill pills */}
          <div className='mt-14 hidden md:flex flex-wrap justify-center gap-2 max-w-xl mx-auto opacity-50 pointer-events-none select-none'>
            {heroContent.skillPills.map((skill) => (
              <span
                key={skill}
                className='text-xs px-3 py-1 rounded-full border font-mono
                  border-gray-300 text-gray-500
                  dark:border-white/20 dark:text-white/60'
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
