import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, Phone } from 'lucide-react'
import CtaBanner from '../components/CtaBanner'
import Reveal from '../components/Reveal'
import { STUDIO_INFO, TREATMENTS } from '../data/studioData'

export default function TreatmentDetailPage() {
  const { slug } = useParams()
  const treatment =
    TREATMENTS.find((item) => item.slug === slug) || TREATMENTS[0]

  const fitItems = treatment.isFitForYou || [
    {
      title: 'Modern Diagnostics',
      description:
        'Evaluated using advanced diagnostic tools and medical software to tailor your constitutional plan.',
    },
    {
      title: 'Fractional Dosing',
      description:
        'Administers the minimum dose necessary to stimulate a natural, side-effect-free healing response.',
    },
    {
      title: 'Nutritional Medicine',
      description:
        'Complements homeopathic remedies with targeted nutrition to optimize recovery and immunity.',
    },
    {
      title: 'Regular Monitoring',
      description:
        'Scheduled follow-ups and timely adjustments ensure steady, realistic long-term improvement.',
    },
  ]

  const timelineSteps = treatment.timelineSteps || [
    {
      step: '01',
      title: 'Diagnostic Assessment',
      detail: 'Detailed evaluation using modern diagnostic tools and medical software.',
    },
    {
      step: '02',
      title: 'Constitutional Plan',
      detail: 'Individualized Fusion Homeopathy prescription in gentle fractional doses.',
    },
    {
      step: '03',
      title: 'Integrated Modalities',
      detail: 'Combined with nutritional medicine or targeted therapies where needed.',
    },
    {
      step: '04',
      title: 'Progress & Adjustments',
      detail: 'Regular monitoring to track recovery and refine your care plan.',
    },
  ]

  return (
    <div className="bg-mono-canvas min-h-screen">
      <section className="mx-auto max-w-[1220px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <Link to="/treatments" className="hover:text-[#105090]">
            Treatments
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">{treatment.title}</span>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="animate-slide-right lg:col-span-6">
            <span className="inline-block rounded-full bg-[#E6F4F8] px-3 py-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
              {treatment.category}
            </span>
            <h1 className="mt-3 text-[38px] font-normal leading-[1.06] text-[#14181C] sm:text-[50px]">
              {treatment.title}
            </h1>
            <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-[#4C5661]">
              {treatment.shortDescription}
            </p>

            {/* 3-Column Spec Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#DDE5EE] py-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6E7885] uppercase">
                  Care Style
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#14181C]">
                  {treatment.duration}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6E7885] uppercase">
                  Approach
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#105090]">
                  Fusion Homeopathy
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6E7885] uppercase">
                  Safety
                </p>
                <p className="mt-1 text-[15px] font-semibold text-[#1898B8]">
                  Gentle · Non-toxic
                </p>
              </div>
            </div>

            {treatment.highlights && (
              <ul className="mt-6 space-y-2.5">
                {treatment.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-[14px] text-[#3B444E]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1898B8]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to={`/book?treatment=${treatment.slug}`}
                className="brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Book consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/[^\d]/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#DDE5EE] bg-white px-5 py-3 text-[13.5px] font-medium text-[#14181C] transition-colors hover:border-[#105090]"
              >
                <Phone className="h-3.5 w-3.5 text-[#105090]" />
                {STUDIO_INFO.phone}
              </a>
            </div>
          </div>

          <div className="animate-slide-left lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white shadow-sm">
              <img
                src={treatment.image}
                alt={treatment.title}
                className="aspect-[4/3.5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Pillars & Timeline */}
      <section className="mx-auto max-w-[1220px] px-5 pb-16 sm:px-8">
        <Reveal>
          <div className="grid gap-8 border-t border-[#DDE5EE] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
                How It Works
              </span>
              <h2 className="mt-2 text-[26px] font-normal text-[#14181C] sm:text-[32px]">
                What our protocol includes
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {fitItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#DDE5EE] bg-white p-5"
                  >
                    <h3 className="text-[15.5px] font-semibold text-[#14181C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#4C5661]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-semibold tracking-[0.06em] text-[#D01820] uppercase">
                Patient Journey
              </span>
              <h2 className="mt-2 text-[26px] font-normal text-[#14181C] sm:text-[32px]">
                Step-by-step care timeline
              </h2>
              <div className="mt-6 space-y-3.5">
                {timelineSteps.map((step) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-4 rounded-2xl border border-[#DDE5EE] bg-white p-5"
                  >
                    <span className="brand-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-[#14181C]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#4C5661]">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </div>
  )
}
