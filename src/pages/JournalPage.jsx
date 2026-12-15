import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CtaBanner from '../components/CtaBanner'
import Reveal from '../components/Reveal'
import { JOURNAL_ARTICLES } from '../data/studioData'

const JOURNAL_CATEGORIES = [
  'All',
  'Skin Wellness',
  'Fusion Care',
  'Methodology',
  'Patient Guide',
]

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === activeCategory)

  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <div className="bg-mono-canvas min-h-screen">
      <section className="mx-auto max-w-[1220px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">Journal</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="animate-fade-up text-[38px] font-normal leading-[1.06] text-[#14181C] sm:text-[52px]">
              Insights on{' '}
              <span className="brand-gradient-text font-medium">
                Fusion Homeopathy
              </span>{' '}
              & skin wellness
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#4C5661]">
              In-depth guides from Dr. Paul’s Homeozone—exploring three-layer
              skin healing, modern diagnostic integration, and realistic
              recovery timelines.
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE5EE] pb-5">
          <div className="flex flex-wrap gap-2">
            {JOURNAL_CATEGORIES.map((category) => {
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
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          </span>
        </div>

        {/* Featured Article Card */}
        {featured && (
          <Reveal>
            <Link
              to={`/journal/${featured.slug}`}
              className="group mt-8 grid overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white transition-all duration-300 hover:border-[#1898B8] hover:shadow-md lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full max-h-[380px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-[11.5px] text-[#6E7885]">
                    <span className="rounded-full bg-[#E6F4F8] px-2.5 py-0.5 font-semibold text-[#105090]">
                      {featured.category}
                    </span>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <h2 className="mt-4 text-[26px] font-normal leading-[1.2] text-[#14181C] sm:text-[30px]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#4C5661]">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EDF3F8] pt-4">
                  <div>
                    <p className="text-[13px] font-semibold text-[#14181C]">
                      {featured.author}
                    </p>
                    <p className="text-[11.5px] text-[#6E7885]">
                      {featured.date}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#105090]">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Remaining Articles */}
        {rest.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {rest.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 80}>
                <Link
                  to={`/journal/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DDE5EE] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#1898B8] hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#EDF3F8]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-[11.5px] text-[#6E7885]">
                    <span className="rounded-full bg-[#E6F4F8] px-2.5 py-0.5 font-semibold text-[#105090]">
                      {article.category}
                    </span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-[18px] font-semibold leading-snug text-[#14181C]">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#4C5661]">
                    {article.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#105090]">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <CtaBanner />
    </div>
  )
}
