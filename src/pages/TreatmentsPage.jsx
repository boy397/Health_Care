import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import Reveal from '../components/Reveal'
import { DURATION_GUIDELINES, TREATMENTS } from '../data/studioData'

const CATEGORIES = [
  'All',
  'Skin & Hair',
  'Joint & Autoimmune',
  'Digestive & Respiratory',
  'Chronic & Lifestyle',
]

export default function TreatmentsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeDuration, setActiveDuration] = useState(0)

  const filtered =
    activeCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory)

  return (
    <div className="bg-mono-canvas min-h-screen pb-16">
      <section className="mx-auto max-w-[1220px] px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">Treatments</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="animate-fade-up text-[38px] font-normal leading-[1.06] text-[#14181C] sm:text-[52px]">
              Conditions we treat with{' '}
              <span className="brand-gradient-text font-medium">
                Fusion Homeopathy
              </span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#4C5661]">
              From eczema, psoriasis, and alopecia areata to osteoarthritis,
              ankylosing spondylitis, and digestive disorders—every plan is
              individualized using modern diagnostics and gentle fractional
              doses.
            </p>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE5EE] pb-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'brand-gradient text-white shadow-sm'
                      : 'border border-[#DDE5EE] bg-white text-[#4C5661] hover:border-[#105090] hover:text-[#105090]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
          <span className="text-[12.5px] text-[#6E7885]">
            {filtered.length} {filtered.length === 1 ? 'program' : 'programs'}
          </span>
        </div>

        {/* Treatments Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <Link
                to={`/treatments/${item.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-[#DDE5EE] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1898B8] hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EDF3F8]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between text-[11.5px]">
                  <span className="rounded-full bg-[#E6F4F8] px-2.5 py-0.5 font-medium text-[#105090]">
                    {item.category}
                  </span>
                  <span className="font-medium text-[#6E7885]">
                    {item.duration}
                  </span>
                </div>
                <h2 className="mt-2 text-[17.5px] font-semibold text-[#14181C]">
                  {item.title}
                </h2>
                <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#4C5661]">
                  {item.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#105090]">
                  View details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Treatment Duration & Timeline Section (from Document 1) */}
        <Reveal className="mt-16">
          <div className="rounded-3xl border border-[#DDE5EE] bg-white p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DDE5EE] pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-[#D01820] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  Recovery Timelines
                </span>
                <h2 className="mt-1.5 text-[26px] font-normal text-[#14181C] sm:text-[32px]">
                  On average, how long does our treatment take?
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] text-[#4C5661]">
                Duration depends on the condition, overall health, age,
                lifestyle, and how long the illness has been present.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DURATION_GUIDELINES.map((item, idx) => {
                const isSelected = activeDuration === idx
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveDuration(idx)}
                    className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? 'brand-gradient border-transparent text-white shadow-md'
                        : 'border-[#DDE5EE] bg-[#F6F8FB] text-[#14181C] hover:border-[#1898B8]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span
                        className={`font-semibold ${
                          isSelected ? 'text-[#CBEAF5]' : 'text-[#105090]'
                        }`}
                      >
                        {item.step} · {item.timeline}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[16.5px] font-semibold">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-[13px] leading-relaxed ${
                        isSelected ? 'text-[#E6F4F8]' : 'text-[#4C5661]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
