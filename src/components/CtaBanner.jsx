import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function CtaBanner({
  eyebrow = 'Fusion Homeopathy · Since 2007',
  title = 'Begin your personalized healing journey',
  description = 'Schedule a comprehensive diagnostic and constitutional consultation with Dr. Paul’s Homeozone—gentle, side-effect-free care tailored to your health profile.',
  buttonLabel = 'Book a consultation',
}) {
  return (
    <section className="mx-auto max-w-[1220px] px-5 pb-16 sm:px-8">
      <Reveal direction="up">
        <div className="brand-gradient-deep relative overflow-hidden rounded-3xl px-6 py-10 text-white shadow-lg sm:px-12 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D01820] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white uppercase">
                {eyebrow}
              </span>
              <h2 className="mt-3.5 text-[28px] font-normal leading-tight text-white sm:text-[34px]">
                {title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#D8EBF5]">
                {description}
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[13.5px] font-semibold text-[#105090] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EDF3F8]"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4 text-[#D01820]" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
