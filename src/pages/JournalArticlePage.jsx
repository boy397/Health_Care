import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import CtaBanner from '../components/CtaBanner'
import { JOURNAL_ARTICLES } from '../data/studioData'

export default function JournalArticlePage() {
  const { slug } = useParams()
  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0]

  return (
    <div className="bg-mono-canvas min-h-screen">
      <article className="mx-auto max-w-[1040px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <Link to="/journal" className="hover:text-[#105090]">
            Journal
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">{article.category}</span>
        </div>

        <header className="animate-fade-up mt-7 max-w-[780px]">
          <span className="inline-block rounded-full bg-[#E6F4F8] px-3 py-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
            {article.category}
          </span>
          <h1 className="mt-3 text-[34px] font-normal leading-[1.1] text-[#14181C] sm:text-[48px]">
            {article.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-[#4C5661]">
            <span className="font-semibold text-[#14181C]">{article.author}</span>
            <span>·</span>
            <span>{article.authorRole}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white shadow-sm">
          <img
            src={article.image}
            alt={article.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mx-auto mt-12 max-w-[720px]">
          <p className="text-[18px] leading-relaxed text-[#203038]">
            {article.excerpt}
          </p>

          <div className="mt-8 space-y-8 border-t border-[#DDE5EE] pt-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[22px] font-semibold text-[#14181C] sm:text-[25px]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.75] text-[#4C5661]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {article.takeaways && (
            <div className="mt-10 rounded-2xl border border-[#CBEAF5] bg-[#E6F4F8] p-6 sm:p-8">
              <h3 className="text-[16px] font-semibold text-[#105090]">
                Key takeaways
              </h3>
              <ul className="mt-4 space-y-2.5">
                {article.takeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14.5px] text-[#203038]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1898B8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 border-t border-[#DDE5EE] pt-6">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#105090] hover:text-[#1898B8]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all journal articles
            </Link>
          </div>
        </div>
      </article>

      <CtaBanner />
    </div>
  )
}
