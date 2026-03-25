'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'

// ─── Types ────────────────────────────────────────────────────────────────────
interface Course {
  id: number
  title: string
  instructor: string
  rating: number
  reviews: number
  price: number
  oldPrice: number
  badge?: string
  level: string
  hours: number
  category: string
  emoji: string
}
interface Category {
  name: string
  icon: string
  count: number
  color: string
}
interface Instructor {
  name: string
  role: string
  students: string
  courses: number
  rating: number
  avatar: string
}
interface Testimonial {
  name: string
  role: string
  text: string
  avatar: string
  course: string
}

// ─── Hero slide definitions ───────────────────────────────────────────────────
const SLIDES = [
  {
    id: 1,
    bg: 'from-[#0c1507] via-[#162408] to-[#0a1205]',
    glowColor: '#a3e635',
    title: 'Build In-Demand Tech Skills',
    subtitle:
      'Access 1,800+ expert-led courses in web dev, data science, cloud & more — all in one place.',
    primaryCta: 'Start Learning Free',
    primaryHref: '/courses',
    secondaryCta: 'Explore Courses',
    secondaryHref: '/courses',
    IllustrationContent: () => (
      <div className='relative w-full h-full flex items-center justify-center'>
        <div
          className='absolute inset-0 opacity-25 pointer-events-none'
          style={{
            backgroundImage:
              'radial-gradient(circle at 55% 50%, #a3e635 0%, transparent 65%)',
          }}
        />
        <div className='relative grid grid-cols-3 gap-4'>
          {['⚛️', '🐍', '☁️', '🎨', '🔐', '🤖'].map((e, i) => (
            <div
              key={i}
              className='w-16 h-16 rounded-2xl bg-white/5 border border-lime-400/25 flex items-center justify-center text-2xl backdrop-blur-sm'
            >
              {e}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 2,
    bg: 'from-[#060c18] via-[#08101f] to-[#040810]',
    glowColor: '#38bdf8',
    title: 'Launch Your Dev Career in 6 Months',
    subtitle:
      'Structured learning paths take you from zero to job-ready — with real portfolio projects along the way.',
    primaryCta: 'View Learning Paths',
    primaryHref: '/paths',
    secondaryCta: 'See Success Stories',
    secondaryHref: '/testimonials',
    IllustrationContent: () => (
      <div className='relative w-full h-full flex items-center justify-center'>
        <div
          className='absolute inset-0 opacity-25 pointer-events-none'
          style={{
            backgroundImage:
              'radial-gradient(circle at 55% 50%, #38bdf8 0%, transparent 65%)',
          }}
        />
        <div className='relative w-52 bg-white/5 border border-sky-400/25 rounded-2xl p-5 backdrop-blur-sm'>
          <p className='text-xs text-sky-400 font-black mb-4 uppercase tracking-widest'>
            Your Path
          </p>
          {['HTML & CSS', 'JavaScript', 'React', 'Node.js', 'Get Hired ✓'].map(
            (step, i) => (
              <div key={i} className='flex items-center gap-3 mb-3 last:mb-0'>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${i < 4 ? 'bg-lime-400 text-neutral-950' : 'bg-lime-400/20 text-lime-400 border border-lime-400'}`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-sm ${i < 4 ? 'text-white' : 'text-lime-400 font-black'}`}
                >
                  {step}
                </span>
              </div>
            ),
          )}
        </div>
      </div>
    ),
  },
  {
    id: 3,
    bg: 'from-[#180a00] via-[#1a0c02] to-[#0e0600]',
    glowColor: '#fb923c',
    title: 'Get Certified. Get Hired.',
    subtitle:
      'Earn industry-recognised certificates that open doors at top tech companies across Africa and globally.',
    primaryCta: 'Browse Certificates',
    primaryHref: '/certificates',
    secondaryCta: 'Learn AI Skills',
    secondaryHref: '/ai',
    IllustrationContent: () => (
      <div className='relative w-full h-full flex items-center justify-center'>
        <div
          className='absolute inset-0 opacity-25 pointer-events-none'
          style={{
            backgroundImage:
              'radial-gradient(circle at 55% 50%, #fb923c 0%, transparent 65%)',
          }}
        />
        <div className='relative w-52 bg-white/5 border border-orange-400/25 rounded-2xl p-6 text-center backdrop-blur-sm'>
          <div className='w-14 h-14 rounded-full bg-lime-400 flex items-center justify-center text-2xl mx-auto mb-4'>
            🏆
          </div>
          <p className='text-white font-black text-sm mb-1'>
            Certificate of Completion
          </p>
          <p className='text-orange-400 text-xs font-bold mb-4'>
            React Developer Track
          </p>
          <div className='border-t border-white/10 pt-4'>
            <p className='text-xs text-neutral-400'>Awarded to</p>
            <p className='text-white font-black text-sm'>Your Name Here</p>
          </div>
          <p className='text-lime-400 text-xs font-bold mt-3'>
            ✓ Verified by Micbol Tech
          </p>
        </div>
      </div>
    ),
  },
]

// ─── Data ─────────────────────────────────────────────────────────────────────
const COURSES: Course[] = [
  {
    id: 1,
    title: 'The Complete Web Developer Bootcamp 2025',
    instructor: 'Aisha Okonkwo',
    rating: 4.9,
    reviews: 12400,
    price: 14.99,
    oldPrice: 89.99,
    badge: 'Bestseller',
    level: 'Beginner',
    hours: 63,
    category: 'Web Development',
    emoji: '🌐',
  },
  {
    id: 2,
    title: 'Python & Machine Learning A–Z™',
    instructor: 'Chidi Nwosu',
    rating: 4.8,
    reviews: 9800,
    price: 12.99,
    oldPrice: 74.99,
    badge: 'Hot & New',
    level: 'Intermediate',
    hours: 44,
    category: 'Data Science',
    emoji: '🤖',
  },
  {
    id: 3,
    title: 'React + Next.js: Build Modern Apps',
    instructor: 'Fatima Al-Hassan',
    rating: 4.8,
    reviews: 7200,
    price: 13.99,
    oldPrice: 79.99,
    badge: 'Bestseller',
    level: 'Intermediate',
    hours: 38,
    category: 'Web Development',
    emoji: '⚛️',
  },
  {
    id: 4,
    title: 'UI/UX Design Masterclass: Zero to Hero',
    instructor: 'Emeka Eze',
    rating: 4.7,
    reviews: 5600,
    price: 11.99,
    oldPrice: 64.99,
    level: 'Beginner',
    hours: 29,
    category: 'Design',
    emoji: '🎨',
  },
  {
    id: 5,
    title: 'AWS Certified Solutions Architect',
    instructor: 'Ngozi Adeyemi',
    rating: 4.9,
    reviews: 8100,
    price: 15.99,
    oldPrice: 94.99,
    badge: 'Top Rated',
    level: 'Advanced',
    hours: 51,
    category: 'Cloud',
    emoji: '☁️',
  },
  {
    id: 6,
    title: 'Ethical Hacking & Penetration Testing',
    instructor: 'Kofi Mensah',
    rating: 4.8,
    reviews: 6300,
    price: 13.99,
    oldPrice: 84.99,
    badge: 'Hot & New',
    level: 'Intermediate',
    hours: 42,
    category: 'Security',
    emoji: '🔐',
  },
  {
    id: 7,
    title: 'TypeScript: The Complete Developer Guide',
    instructor: 'Zainab Musa',
    rating: 4.8,
    reviews: 4100,
    price: 12.99,
    oldPrice: 69.99,
    badge: 'Bestseller',
    level: 'Intermediate',
    hours: 33,
    category: 'Web Development',
    emoji: '📘',
  },
  {
    id: 8,
    title: 'Flutter & Dart: Build iOS & Android Apps',
    instructor: 'Obinna Obi',
    rating: 4.7,
    reviews: 3800,
    price: 11.99,
    oldPrice: 59.99,
    level: 'Beginner',
    hours: 27,
    category: 'Mobile',
    emoji: '📱',
  },
]

const CATEGORIES: Category[] = [
  {
    name: 'Web Development',
    icon: '🌐',
    count: 1240,
    color: 'from-lime-400/20 to-lime-400/5',
  },
  {
    name: 'Data Science',
    icon: '📊',
    count: 980,
    color: 'from-sky-400/20 to-sky-400/5',
  },
  {
    name: 'UI/UX Design',
    icon: '🎨',
    count: 640,
    color: 'from-pink-400/20 to-pink-400/5',
  },
  {
    name: 'Cybersecurity',
    icon: '🔐',
    count: 430,
    color: 'from-orange-400/20 to-orange-400/5',
  },
  {
    name: 'Cloud & DevOps',
    icon: '☁️',
    count: 520,
    color: 'from-purple-400/20 to-purple-400/5',
  },
  {
    name: 'Mobile Dev',
    icon: '📱',
    count: 390,
    color: 'from-teal-400/20 to-teal-400/5',
  },
  {
    name: 'AI & ML',
    icon: '🤖',
    count: 860,
    color: 'from-yellow-400/20 to-yellow-400/5',
  },
  {
    name: 'Blockchain',
    icon: '⛓️',
    count: 220,
    color: 'from-rose-400/20 to-rose-400/5',
  },
]

const INSTRUCTORS: Instructor[] = [
  {
    name: 'Aisha Okonkwo',
    role: 'Full-Stack Engineer',
    students: '48K',
    courses: 12,
    rating: 4.9,
    avatar: 'AO',
  },
  {
    name: 'Chidi Nwosu',
    role: 'Data Scientist',
    students: '32K',
    courses: 8,
    rating: 4.8,
    avatar: 'CN',
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'React Specialist',
    students: '27K',
    courses: 6,
    rating: 4.8,
    avatar: 'FA',
  },
  {
    name: 'Emeka Eze',
    role: 'UX Designer',
    students: '19K',
    courses: 5,
    rating: 4.7,
    avatar: 'EE',
  },
]

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Tunde Balogun',
    role: 'Frontend Dev @ Flutterwave',
    text: 'Micbol Tech completely transformed my career. I went from zero coding knowledge to landing a dev role in just 8 months. Real-world projects and an incredible community.',
    avatar: 'TB',
    course: 'Complete Web Developer Bootcamp',
  },
  {
    name: 'Amara Diallo',
    role: 'Data Analyst @ MTN',
    text: 'The Python & ML course was exactly what I needed. Clear explanations, practical exercises. I got a 40% salary bump after finishing the Data Science track.',
    avatar: 'AD',
    course: 'Python & Machine Learning A–Z',
  },
  {
    name: 'Segun Adewale',
    role: 'Cloud Engineer @ Andela',
    text: 'Passed my AWS cert on first attempt! The instructor breaks things down in a way that finally clicked for me. Worth every naira.',
    avatar: 'SA',
    course: 'AWS Certified Solutions Architect',
  },
]

const STATS = [
  { value: '240K+', label: 'Active Learners' },
  { value: '1,800+', label: 'Expert-led Courses' },
  { value: '98%', label: 'Completion Rate' },
  { value: '50+', label: 'Countries Reached' },
]

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <span className='flex items-center gap-0.5'>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3 h-3 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-neutral-600'}`}
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
        </svg>
      ))}
    </span>
  )
}

// ─── Course Card ──────────────────────────────────────────────────────────────
function CourseCard({ course }: { course: Course }) {
  return (
    <div className='group relative flex-shrink-0 w-60 rounded-xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 shadow-sm hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer'>
      <div className='relative h-32 bg-neutral-900 flex items-center justify-center overflow-hidden'>
        <div
          className='absolute inset-0 opacity-30'
          style={{
            backgroundImage: `radial-gradient(circle at 40% 50%, #a3e635, transparent 70%)`,
          }}
        />
        <span className='text-4xl relative z-10'>{course.emoji}</span>
        {course.badge && (
          <span className='absolute top-2 left-2 text-[10px] font-black px-2 py-0.5 rounded bg-lime-400 text-neutral-950 uppercase tracking-wide z-10'>
            {course.badge}
          </span>
        )}
      </div>
      <div className='p-4'>
        <h3 className='font-bold text-xs leading-snug text-neutral-900 dark:text-white line-clamp-2 mb-1'>
          {course.title}
        </h3>
        <p className='text-[11px] text-neutral-500 dark:text-neutral-400 mb-1.5'>
          {course.instructor}
        </p>
        <div className='flex items-center gap-1.5 mb-1'>
          <span className='text-xs font-black text-amber-500'>
            {course.rating}
          </span>
          <StarRating rating={course.rating} />
          <span className='text-[10px] text-neutral-400'>
            ({(course.reviews / 1000).toFixed(1)}k)
          </span>
        </div>
        <p className='text-[11px] text-neutral-400 mb-3'>
          {course.hours}h · {course.level}
        </p>
        <div className='flex items-baseline gap-2'>
          <span className='text-sm font-black text-neutral-900 dark:text-white'>
            ${course.price}
          </span>
          <span className='text-xs text-neutral-400 line-through'>
            ${course.oldPrice}
          </span>
        </div>
      </div>
      {/* Slide-up CTA */}
      <div className='absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-white dark:from-neutral-900 pt-8 translate-y-full group-hover:translate-y-0 transition-transform duration-300'>
        <button className='w-full py-2 rounded-lg bg-lime-400 text-neutral-950 text-xs font-black hover:bg-lime-300 transition-colors'>
          Enroll Now →
        </button>
      </div>
    </div>
  )
}

// ─── Horizontal Course Carousel ───────────────────────────────────────────────
function CourseCarousel({
  title,
  subtitle,
  courses,
}: {
  title: string
  subtitle?: string
  courses: Course[]
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const check = () => {
    const el = trackRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 0)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
  }
  const scroll = (dir: 'left' | 'right') =>
    trackRef.current?.scrollBy({
      left: dir === 'right' ? 280 : -280,
      behavior: 'smooth',
    })

  return (
    <div>
      <div className='flex items-end justify-between mb-4 px-4 sm:px-0'>
        <div>
          <h2 className='text-lg sm:text-xl font-black text-neutral-900 dark:text-white'>
            {title}
          </h2>
          {subtitle && (
            <p className='text-xs text-neutral-500 dark:text-neutral-400 mt-0.5'>
              {subtitle}
            </p>
          )}
        </div>
        <div className='flex gap-2'>
          {(['left', 'right'] as const).map((dir) => {
            const enabled = dir === 'left' ? canLeft : canRight
            return (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                disabled={!enabled}
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all text-xs ${enabled ? 'border-neutral-300 dark:border-white/20 hover:border-lime-400 hover:text-lime-400 text-neutral-700 dark:text-white' : 'border-neutral-200 dark:border-white/5 text-neutral-300 dark:text-neutral-700 cursor-not-allowed'}`}
              >
                {dir === 'left' ? (
                  <svg
                    className='w-3.5 h-3.5'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2.5}
                      d='M15 19l-7-7 7-7'
                    />
                  </svg>
                ) : (
                  <svg
                    className='w-3.5 h-3.5'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2.5}
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                )}
              </button>
            )
          })}
        </div>
      </div>
      <div
        ref={trackRef}
        onScroll={check}
        className='flex gap-4 overflow-x-auto pb-3 px-4 sm:px-0'
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  )
}

// ─── Hero Carousel ────────────────────────────────────────────────────────────
function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback((idx: number) => {
    setCurrent(idx)
    setAnimKey((k) => k + 1)
  }, [])

  const next = useCallback(
    () => goTo((current + 1) % SLIDES.length),
    [current, goTo],
  )
  const prev = useCallback(
    () => goTo((current - 1 + SLIDES.length) % SLIDES.length),
    [current, goTo],
  )

  useEffect(() => {
    timerRef.current = setInterval(next, 5500)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [next])

  const slide = SLIDES[current]

  return (
    <>
      <style>{`
        @keyframes mbHeroLeft  { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes mbHeroRight { from{opacity:0;transform:translateX( 28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes mbProgress  { from{width:0%} to{width:100%} }
        .mb-hero-left  { animation: mbHeroLeft  0.55s ease forwards }
        .mb-hero-right { animation: mbHeroRight 0.55s ease forwards }
        .mb-progress   { animation: mbProgress ${5500}ms linear forwards }
        ::-webkit-scrollbar { display:none }
      `}</style>

      <section
        className={`relative overflow-hidden bg-gradient-to-r ${slide.bg} transition-colors duration-700`}
        style={{ height: 'clamp(340px,46vw,440px)' }}
      >
        {/* Subtle grid */}
        <div
          className='absolute inset-0 opacity-[0.035]'
          style={{
            backgroundImage:
              'linear-gradient(rgba(163,230,53,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(163,230,53,.6) 1px,transparent 1px)',
            backgroundSize: '52px 52px',
          }}
        />

        {/* Glow */}
        <div
          className='absolute inset-0 pointer-events-none transition-all duration-700'
          style={{
            backgroundImage: `radial-gradient(ellipse 70% 80% at 80% 50%, ${slide.glowColor}18 0%, transparent 70%)`,
          }}
        />

        {/* Content grid */}
        <div className='relative h-full container max-w-6xl mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-8 items-center'>
          {/* ← Text */}
          <div
            key={`t-${animKey}`}
            className='mb-hero-left flex flex-col justify-center py-10'
          >
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full border border-lime-400/30 bg-lime-400/10 text-lime-400 text-xs font-black mb-5 w-fit'>
              <span className='w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse' />
              Micbol Tech
            </div>
            <h1 className='text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-white leading-[1.1] mb-4 tracking-tight'>
              {slide.title}
            </h1>
            <p className='text-neutral-300 text-sm sm:text-base max-w-md leading-relaxed mb-7'>
              {slide.subtitle}
            </p>
            <div className='flex flex-wrap gap-3'>
              <Link
                href={slide.primaryHref}
                className='px-6 py-2.5 rounded-full bg-lime-400 text-neutral-950 font-black text-sm hover:bg-lime-300 transition-colors shadow-lg shadow-lime-400/20'
              >
                {slide.primaryCta}
              </Link>
              <Link
                href={slide.secondaryHref}
                className='px-6 py-2.5 rounded-full border border-white/25 text-white font-bold text-sm hover:border-lime-400 hover:text-lime-400 transition-colors'
              >
                {slide.secondaryCta}
              </Link>
            </div>
          </div>

          {/* → Illustration */}
          <div
            key={`i-${animKey}`}
            className='mb-hero-right hidden lg:flex items-center justify-center h-full'
          >
            <div className='w-full h-64'>
              <slide.IllustrationContent />
            </div>
          </div>
        </div>

        {/* ← Arrow */}
        <button
          onClick={prev}
          className='absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 border border-white/10 text-white flex items-center justify-center hover:bg-black/60 hover:border-lime-400 transition-all backdrop-blur-sm z-10'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2.5}
              d='M15 19l-7-7 7-7'
            />
          </svg>
        </button>

        {/* → Arrow */}
        <button
          onClick={next}
          className='absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 border border-white/10 text-white flex items-center justify-center hover:bg-black/60 hover:border-lime-400 transition-all backdrop-blur-sm z-10'
        >
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2.5}
              d='M9 5l7 7-7 7'
            />
          </svg>
        </button>

        {/* Dot indicators */}
        <div className='absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10'>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-5 h-2 bg-lime-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className='absolute bottom-0 left-0 right-0 h-px bg-white/5'>
          <div key={animKey} className='mb-progress h-full bg-lime-400' />
        </div>
      </section>
    </>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className='min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300'>
      {/* HERO */}
      <HeroCarousel />

      {/* STATS */}
      <section className='border-b border-neutral-100 dark:border-white/5 bg-neutral-50 dark:bg-neutral-900/40'>
        <div className='container max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6'>
          {STATS.map((s) => (
            <div key={s.label} className='text-center'>
              <p className='text-3xl font-black text-lime-400 mb-0.5'>
                {s.value}
              </p>
              <p className='text-xs text-neutral-500 dark:text-neutral-400'>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className='py-14 px-4 sm:px-6'>
        <div className='container max-w-6xl mx-auto'>
          <div className='flex items-end justify-between mb-7'>
            <div>
              <p className='text-lime-500 text-xs font-black uppercase tracking-widest mb-1'>
                Browse Topics
              </p>
              <h2 className='text-2xl font-black'>Top Categories</h2>
            </div>
            <Link
              href='/categories'
              className='text-sm text-lime-500 hover:text-lime-400 font-bold transition-colors hidden sm:block'
            >
              View all →
            </Link>
          </div>
          <div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3'>
            {CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className={`group p-4 rounded-2xl border border-neutral-200 dark:border-white/10 bg-gradient-to-br ${cat.color} hover:border-lime-400/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center`}
              >
                <span className='text-2xl block mb-2'>{cat.icon}</span>
                <p className='font-bold text-xs text-neutral-900 dark:text-white leading-tight'>
                  {cat.name}
                </p>
                <p className='text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5'>
                  {cat.count.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE CAROUSELS */}
      <section className='py-14 bg-neutral-50 dark:bg-neutral-900/30'>
        <div className='container max-w-6xl mx-auto px-0 sm:px-6 space-y-12'>
          <CourseCarousel
            title='🔥 Trending Right Now'
            subtitle='Most-enrolled courses this week'
            courses={COURSES}
          />
          <CourseCarousel
            title='⭐ Bestsellers'
            subtitle='Highest-rated courses of all time'
            courses={[...COURSES].reverse()}
          />
          <CourseCarousel
            title='✨ New & Noteworthy'
            subtitle='Fresh courses added this month'
            courses={COURSES.slice(3)}
          />
        </div>
      </section>

      {/* WHY MICBOL */}
      <section className='py-14 px-4 sm:px-6'>
        <div className='container max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center'>
          <div>
            <p className='text-lime-500 text-xs font-black uppercase tracking-widest mb-3'>
              Why Choose Us
            </p>
            <h2 className='text-2xl sm:text-3xl font-black mb-5 leading-tight'>
              Built for Africa's Next Generation of Tech Talent
            </h2>
            <p className='text-neutral-500 dark:text-neutral-400 leading-relaxed mb-7 text-sm'>
              Micbol Tech courses are designed by industry practitioners who
              understand the real-world tech landscape — from Nairobi to Lagos
              to Cairo.
            </p>
            <div className='space-y-4'>
              {[
                {
                  icon: '🎯',
                  title: 'Project-Based Learning',
                  desc: 'Build real portfolio projects from day one.',
                },
                {
                  icon: '🏆',
                  title: 'Industry Certificates',
                  desc: 'Earn credentials employers actually recognise.',
                },
                {
                  icon: '💬',
                  title: 'Lifetime Community Access',
                  desc: 'Join a 240K+ strong learner network.',
                },
                {
                  icon: '📲',
                  title: 'Learn Anywhere',
                  desc: 'Mobile-first, optimised for any connection speed.',
                },
              ].map((item) => (
                <div key={item.title} className='flex items-start gap-4'>
                  <div className='w-9 h-9 rounded-xl bg-lime-400/10 flex items-center justify-center flex-shrink-0 text-lg'>
                    {item.icon}
                  </div>
                  <div>
                    <p className='font-black text-sm text-neutral-900 dark:text-white'>
                      {item.title}
                    </p>
                    <p className='text-xs text-neutral-500 dark:text-neutral-400'>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard card */}
          <div className='hidden lg:flex items-center justify-center'>
            <div className='relative w-68'>
              <div className='absolute -right-5 top-5 w-full h-60 rounded-2xl bg-lime-400/5 border border-lime-400/10 rotate-6' />
              <div className='relative w-full rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-2xl shadow-black/40'>
                <div className='flex items-center gap-3 mb-5'>
                  <div className='w-9 h-9 rounded-full bg-lime-400 flex items-center justify-center font-black text-neutral-950 text-sm'>
                    M
                  </div>
                  <div>
                    <p className='text-xs font-black text-white'>
                      My Dashboard
                    </p>
                    <p className='text-[11px] text-neutral-400'>
                      Continue learning
                    </p>
                  </div>
                </div>
                {[
                  'React Fundamentals',
                  'Node.js APIs',
                  'TypeScript Deep Dive',
                ].map((c, i) => (
                  <div key={c} className='flex items-center gap-3 mb-3'>
                    <div className='flex-1 h-1.5 rounded-full bg-neutral-800 overflow-hidden'>
                      <div
                        className='h-full rounded-full bg-lime-400'
                        style={{ width: `${[85, 60, 30][i]}%` }}
                      />
                    </div>
                    <span className='text-[10px] text-neutral-400 w-7 text-right'>
                      {[85, 60, 30][i]}%
                    </span>
                  </div>
                ))}
                <div className='mt-5 pt-4 border-t border-white/5 flex justify-between'>
                  {[
                    { l: 'Streak', v: '14 🔥', c: 'text-lime-400' },
                    { l: 'XP', v: '4,820', c: 'text-white' },
                    { l: 'Badges', v: '7 🏅', c: 'text-white' },
                  ].map((s) => (
                    <div key={s.l} className='text-center'>
                      <p className='text-xs text-neutral-400'>{s.l}</p>
                      <p className={`text-sm font-black ${s.c}`}>{s.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section className='py-14 px-4 sm:px-6 bg-neutral-50 dark:bg-neutral-900/30'>
        <div className='container max-w-6xl mx-auto'>
          <div className='text-center mb-9'>
            <p className='text-lime-500 text-xs font-black uppercase tracking-widest mb-1'>
              Learn from the Best
            </p>
            <h2 className='text-2xl font-black'>Top Instructors</h2>
          </div>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
            {INSTRUCTORS.map((inst) => (
              <div
                key={inst.name}
                className='group p-5 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 hover:border-lime-400/50 hover:-translate-y-1 transition-all duration-300 text-center'
              >
                <div className='w-12 h-12 rounded-full bg-gradient-to-br from-lime-400 to-lime-600 flex items-center justify-center font-black text-neutral-950 text-sm mx-auto mb-3'>
                  {inst.avatar}
                </div>
                <h3 className='font-black text-sm text-neutral-900 dark:text-white mb-0.5'>
                  {inst.name}
                </h3>
                <p className='text-xs text-lime-500 font-bold mb-3'>
                  {inst.role}
                </p>
                <div className='flex justify-center gap-3 text-[11px] text-neutral-500 dark:text-neutral-400 border-t border-neutral-100 dark:border-white/5 pt-3'>
                  {[
                    { v: inst.students, l: 'Students' },
                    { v: String(inst.courses), l: 'Courses' },
                    { v: `⭐${inst.rating}`, l: 'Rating', amber: true },
                  ].map((s) => (
                    <div key={s.l}>
                      <p
                        className={`font-black text-sm ${s.amber ? 'text-amber-400' : 'text-neutral-900 dark:text-white'}`}
                      >
                        {s.v}
                      </p>
                      <p>{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className='py-14 px-4 sm:px-6'>
        <div className='container max-w-6xl mx-auto'>
          <div className='text-center mb-9'>
            <p className='text-lime-500 text-xs font-black uppercase tracking-widest mb-1'>
              Student Stories
            </p>
            <h2 className='text-2xl font-black'>Real People. Real Results.</h2>
          </div>
          <div className='grid md:grid-cols-3 gap-5'>
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className='p-6 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-900 flex flex-col'
              >
                <span className='text-lime-400 text-4xl font-black leading-none mb-3'>
                  "
                </span>
                <p className='text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed flex-1 mb-5'>
                  {t.text}
                </p>
                <div className='border-t border-neutral-100 dark:border-white/5 pt-4'>
                  <div className='flex items-center gap-3'>
                    <div className='w-8 h-8 rounded-full bg-gradient-to-br from-lime-400 to-lime-600 flex items-center justify-center font-black text-neutral-950 text-xs flex-shrink-0'>
                      {t.avatar}
                    </div>
                    <div>
                      <p className='font-black text-sm text-neutral-900 dark:text-white'>
                        {t.name}
                      </p>
                      <p className='text-xs text-neutral-400'>{t.role}</p>
                    </div>
                  </div>
                  <p className='text-[11px] text-lime-500 font-bold mt-2'>
                    📚 {t.course}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='py-14 px-4 sm:px-6'>
        <div className='container max-w-6xl mx-auto'>
          <div className='relative overflow-hidden rounded-3xl bg-neutral-950 dark:bg-neutral-900 border border-white/10 p-12 text-center'>
            <div className='absolute inset-0 pointer-events-none'>
              <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[220px] rounded-full bg-lime-400/15 blur-[80px]' />
            </div>
            <div className='relative'>
              <p className='text-lime-400 text-xs font-black uppercase tracking-widest mb-3'>
                Limited Time
              </p>
              <h2 className='text-3xl sm:text-4xl font-black text-white mb-3 leading-tight'>
                Start Learning <span className='text-lime-400'>Free</span> Today
              </h2>
              <p className='text-neutral-400 max-w-md mx-auto mb-8 text-sm'>
                No credit card required. Get instant access to free previews
                across every category.
              </p>
              <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                <button className='px-8 py-3 rounded-full bg-lime-400 text-neutral-950 font-black text-sm hover:bg-lime-300 transition-colors'>
                  Get Started — It's Free
                </button>
                <button className='px-8 py-3 rounded-full border border-white/20 text-white font-bold text-sm hover:border-lime-400 hover:text-lime-400 transition-colors'>
                  Browse Courses
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className='border-t border-neutral-100 dark:border-white/5 bg-neutral-50 dark:bg-neutral-950 py-14 px-4 sm:px-6'>
        <div className='container max-w-6xl mx-auto'>
          <div className='grid grid-cols-2 lg:grid-cols-5 gap-8 mb-10'>
            <div className='col-span-2'>
              <span className='text-xl font-black text-lime-400'>
                Micbol Tech
              </span>
              <p className='text-sm text-neutral-500 dark:text-neutral-400 mt-3 leading-relaxed max-w-xs'>
                Empowering Africa's tech workforce with world-class, affordable
                online education.
              </p>
              <div className='flex gap-2.5 mt-5'>
                {['𝕏', 'in', 'f', '▶'].map((s) => (
                  <button
                    key={s}
                    className='w-8 h-8 rounded-full border border-neutral-200 dark:border-white/10 text-xs font-black text-neutral-500 dark:text-neutral-400 hover:border-lime-400 hover:text-lime-400 transition-colors'
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {[
              {
                title: 'Learn',
                links: [
                  'All Courses',
                  'Certificates',
                  'Learning Paths',
                  'Free Previews',
                ],
              },
              {
                title: 'Company',
                links: ['About Us', 'Careers', 'Blog', 'Press'],
              },
              {
                title: 'Support',
                links: [
                  'Help Centre',
                  'Contact Us',
                  'Privacy Policy',
                  'Terms of Use',
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <p className='text-sm font-black text-neutral-900 dark:text-white mb-4'>
                  {col.title}
                </p>
                <ul className='space-y-2.5'>
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link
                        href='#'
                        className='text-sm text-neutral-500 dark:text-neutral-400 hover:text-lime-400 transition-colors'
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className='border-t border-neutral-200 dark:border-white/5 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3'>
            <p className='text-xs text-neutral-400'>
              © {new Date().getFullYear()} Micbol Tech. All rights reserved.
            </p>
            <p className='text-xs text-neutral-400'>
              Made with <span className='text-lime-400'>♥</span> for Africa's
              tech future
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
