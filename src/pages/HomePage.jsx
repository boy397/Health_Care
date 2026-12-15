import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  Sparkles,
  Layers,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import CtaBanner from '../components/CtaBanner'
import Reveal from '../components/Reveal'
import {
  CONDITIONS_TICKER,
  JOURNAL_ARTICLES,
  SKIN_WELLNESS_APPROACH,
  TREATMENTS,
} from '../data/studioData'

const SCROLL_GALLERY_CARDS = [
  {
    tag: '01 · Since 2007',
    title: 'Modern Diagnostics',
    subtitle: 'Medical software & constitutional evaluation',
    image: '/images/journal-3d-scan.jpg',
    to: '/about',
  },
  {
    tag: '02 · Three-Layer Care',
    title: 'Skin Wellness',
    subtitle: 'Epidermis, dermis & hypodermis healing',
    image: '/images/treatment-whitening.jpg',
    to: '/treatments/comprehensive-skin-wellness',
  },
  {
    tag: '03 · Fractional Doses',
    title: 'Alopecia & Hair',
    subtitle: 'Root-cause autoimmune & scalp care',
    image: '/images/studio-reception.jpg',
    to: '/treatments/hair-solutions',
  },
  {
    tag: '04 · Multi-Modality',
    title: 'Joint & Laser Care',
    subtitle: 'Regenerative medicine & laser therapy',
    image: '/images/treatment-implants.jpg',
    to: '/treatments/joint-bone-osteoarthritis',
  },
  {
    tag: '05 · Zero Steroids',
    title: 'Eczema & Psoriasis',
    subtitle: 'Gentle, long-term immune balance',
    image: '/images/treatment-checkup.jpg',
    to: '/treatments/skin-conditions',
  },
  {
    tag: '06 · Holistic Synergy',
    title: 'Nutritional Medicine',
    subtitle: 'Nutraceuticals & personalized recovery',
    image: '/images/treatment-aligners.jpg',
    to: '/treatments/digestive-disorders',
  },
]

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [sliderOffset, setSliderOffset] = useState(0)
  const [skinTab, setSkinTab] = useState(0)
  const sliderSectionRef = useRef(null)

  const featuredTreatments = TREATMENTS.slice(0, 4)
  const featuredArticle = JOURNAL_ARTICLES[0]

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY)

      if (sliderSectionRef.current) {
        const rect = sliderSectionRef.current.getBoundingClientRect()
        const windowH = window.innerHeight
        // Progress 0 -> 1 as section moves through viewport
        const rawProgress = (windowH - rect.top) / (windowH + rect.height)
        const clamped = Math.max(0, Math.min(1, rawProgress))
        setSliderOffset(clamped * -360)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="bg-mono-canvas min-h-screen">
      {/* Full-Screen Hero Section: Overlaid Navbar + Huge HOMEOZONE + Bottom-Left Buttons */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#092038] text-white">
        <Navbar variant="overlay" />

        <img
          src="/images/hero-dental.jpg"
          alt="Dr. Paul's Homeozone specialist consulting with patient"
          style={{
            transform: `scale(${1 + Math.min(scrollY * 0.00028, 0.14)})`,
          }}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85 transition-transform duration-150 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#092038]/88 via-[#105090]/45 to-[#1898B8]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#092038]/90 via-transparent to-[#092038]/40" />

        {/* Spacer for top navbar */}
        <div className="h-24" />

        {/* Bottom-Left Display Title & Action Buttons */}
        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 pb-14 sm:px-8 sm:pb-20">
          <div className="animate-fade-up">
            <h1 className="text-[58px] font-bold leading-[0.88] tracking-[-0.045em] text-white sm:text-[104px] lg:text-[138px] xl:text-[160px]">
              HOMEO<span className="text-[#7AD9F0]">ZONE</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-[#105090] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EDF3F8]"
              >
                Book now
                <ArrowRight className="h-4 w-4 text-[#D01820]" />
              </Link>
              <a
                href="#explore"
                className="brand-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Explore
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <a
              href="#explore"
              aria-label="Scroll to explore"
              className="animate-scroll-cue inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-white/75 uppercase hover:text-white"
            >
              <span>Scroll</span>
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Smooth Sliding Condition Ticker */}
      <div
        id="explore"
        className="overflow-hidden border-b border-[#DDE5EE] bg-white py-3.5"
      >
        <div className="marquee-track flex items-center gap-8">
          {[...CONDITIONS_TICKER, ...CONDITIONS_TICKER].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-3 text-[13px] font-medium text-[#4C5661]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1898B8]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll-Driven Sliding Picture Gallery on Soft Brand-Tinted Backdrop */}
      <section
        ref={sliderSectionRef}
        className="bg-brand-soft-band overflow-hidden py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.08em] text-[#D01820] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D01820]" />
                  Fusion Homeopathy · Est. 2007
                </span>
                <h2 className="mt-1.5 text-[30px] font-normal text-[#14181C] sm:text-[40px]">
                  Traditional healing,{' '}
                  <span className="brand-gradient-text font-medium">
                    modern precision
                  </span>
                </h2>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9DCE9] bg-white px-4 py-2 text-[13px] font-semibold text-[#105090] shadow-xs transition-all hover:border-[#1898B8] hover:text-[#1898B8]"
              >
                Explore our approach
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Horizontal Picture Cards that Slide as You Scroll */}
        <div className="mt-10 pl-5 sm:pl-[max(2rem,calc((100vw-1220px)/2+2rem))]">
          <div
            className="flex gap-6 transition-transform duration-150 ease-out will-change-transform"
            style={{ transform: `translateX(${sliderOffset}px)` }}
          >
            {SCROLL_GALLERY_CARDS.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group relative h-[360px] w-[280px] shrink-0 overflow-hidden rounded-3xl border-4 border-white bg-[#105090] shadow-lg transition-shadow duration-300 hover:shadow-xl sm:h-[410px] sm:w-[320px]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092038]/92 via-[#105090]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="brand-gradient inline-block rounded-full px-3 py-0.5 text-[10.5px] font-semibold tracking-wide text-white uppercase">
                    {card.tag}
                  </span>
                  <h3 className="mt-2.5 text-[21px] font-semibold leading-tight">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#D8EBF5]">
                    {card.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Concise Visual Skin Wellness Showcase (from Document 2) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-[#D01820] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Skin Wellness
                </span>
                <h2 className="mt-1.5 text-[28px] font-normal text-[#14181C] sm:text-[36px]">
                  Three-layer skin healing from within
                </h2>
              </div>
              <Link
                to="/treatments/comprehensive-skin-wellness"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#105090] hover:text-[#1898B8]"
              >
                Full skin program
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Interactive Tab Buttons */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SKIN_WELLNESS_APPROACH.map((pillar, idx) => {
                const active = skinTab === idx
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSkinTab(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                      active
                        ? 'brand-gradient border-transparent text-white shadow-md'
                        : 'border-[#DDE5EE] bg-white text-[#14181C] hover:border-[#1898B8]'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-semibold uppercase ${
                        active ? 'text-[#CBEAF5]' : 'text-[#1898B8]'
                      }`}
                    >
                      0{idx + 1} · {pillar.subtitle}
                    </p>
                    <p className="mt-1 text-[15px] font-semibold leading-snug">
                      {pillar.title}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Sliding Content Panel */}
            <div className="mt-6 overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white shadow-sm">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${skinTab * 100}%)` }}
              >
                {SKIN_WELLNESS_APPROACH.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="grid w-full shrink-0 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7">
                      <span className="text-[11.5px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
                        {pillar.eyebrow}
                      </span>
                      <h3 className="mt-2 text-[26px] font-normal text-[#14181C] sm:text-[30px]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#4C5661]">
                        {pillar.description}
                      </p>
                      <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#E6F4F8] px-4 py-3 text-[13px] font-medium text-[#105090]">
                        <Layers className="h-4 w-4 shrink-0 text-[#1898B8]" />
                        <span>{pillar.outcome}</span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl bg-[#F6F8FB] p-6 lg:col-span-5">
                      <div>
                        <p className="text-[11.5px] font-semibold tracking-[0.06em] text-[#6E7885] uppercase">
                          Key Remedies
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {pillar.remedies.map((rem) => (
                            <span
                              key={rem}
                              className="rounded-full border border-[#DDE5EE] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#105090]"
                            >
                              {rem}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link
                        to="/book?treatment=comprehensive-skin-wellness"
                        className="brand-gradient mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        Book Skin Consultation
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Treatments Grid */}
      <section className="mx-auto max-w-[1220px] px-5 py-16 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11.5px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
                Conditions & Care
              </span>
              <h2 className="mt-1.5 text-[28px] font-normal text-[#14181C] sm:text-[34px]">
                Focused Fusion Homeopathy programs
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#105090] hover:text-[#1898B8]"
            >
              View all conditions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTreatments.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <Link
                to={`/treatments/${item.slug}`}
                className="group relative flex h-[320px] flex-col justify-end overflow-hidden rounded-3xl bg-[#092038] p-5 text-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092038] via-[#092038]/40 to-transparent" />
                <div className="relative z-10">
                  <span className="inline-block rounded-full bg-[#1898B8] px-2.5 py-0.5 text-[10.5px] font-semibold text-white uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-[19px] font-semibold leading-snug">
                    {item.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#7AD9F0]">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Clinic & Journal Split */}
      <section className="mx-auto max-w-[1220px] px-5 pb-16 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal direction="right">
            <Link
              to="/about"
              className="group block overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1898B8] hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#EDF3F8]">
                <img
                  src="/images/studio-reception.jpg"
                  alt="Dr. Paul's Homeozone Fusion Homeopathy Clinic"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.06em] text-[#1898B8] uppercase">
                    Since 2007
                  </span>
                  <h3 className="mt-1 text-[20px] font-medium text-[#14181C]">
                    What Fusion Homeopathy entails
                  </h3>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#105090] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </Reveal>

          <Reveal direction="left">
            <Link
              to={`/journal/${featuredArticle.slug}`}
              className="group block overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1898B8] hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#EDF3F8]">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.06em] text-[#D01820] uppercase">
                    Journal · {featuredArticle.category}
                  </span>
                  <h3 className="mt-1 text-[20px] font-medium text-[#14181C]">
                    {featuredArticle.title}
                  </h3>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#105090] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
