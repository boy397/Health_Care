import { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import Reveal from '../components/Reveal'
import { FUSION_ELEMENTS, STUDIO_INFO } from '../data/studioData'

export default function AboutPage() {
  const [selectedElement, setSelectedElement] = useState(0)

  return (
    <div className="bg-mono-canvas min-h-screen">
      <section className="mx-auto max-w-[1220px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">Fusion Care</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="animate-fade-up text-[38px] font-normal leading-[1.08] text-[#14181C] sm:text-[52px]">
              Fusion Homeopathy
              <br />
              <span className="brand-gradient-text font-medium">
                since {STUDIO_INFO.founded}
              </span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#4C5661]">
              Dr. Paul’s Homeozone blends classical homeopathic wisdom with
              modern diagnostic tools, advanced medical software, and
              multi-modality therapies for personalized, long-term relief.
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white shadow-sm">
          <img
            src="/images/studio-reception.jpg"
            alt="Dr. Paul's Homeozone Fusion Homeopathy Clinic"
            className="aspect-[16/8] w-full object-cover"
          />
        </div>
      </section>

      {/* Founding Story */}
      <section className="mx-auto max-w-[1220px] px-5 py-10 sm:px-8 sm:py-14">
        <Reveal>
          <div className="grid gap-10 border-t border-[#DDE5EE] pt-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <div className="brand-gradient-deep rounded-2xl p-6 text-white">
                <p className="text-[32px] font-semibold">{STUDIO_INFO.founded}</p>
                <p className="mt-1 text-[13px] text-[#CBEAF5]">
                  Year Dr. Paul’s Homeozone was established
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDE5EE] bg-white p-6">
                <p className="text-[24px] font-semibold text-[#105090]">
                  Zero Side Effects
                </p>
                <p className="mt-1 text-[13px] text-[#4C5661]">
                  Focuses on root-cause healing without reliance on painkillers,
                  anti-allergics, or antibiotics.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-6">
              <h2 className="text-[26px] font-normal leading-[1.3] text-[#14181C] sm:text-[34px]">
                What does it mean when we incorporate Fusion Homeopathy in our
                treatments?
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#4C5661]">
                <p>
                  Incorporating Fusion Homeopathy means integrating traditional
                  homeopathic principles with modern medical approaches and
                  technologies. At Dr. Paul’s Homeozone, we evaluate each
                  patient’s physical, emotional, and psychological profile using
                  advanced diagnostic tools and medical software.
                </p>
                <p>
                  For complex conditions like Osteoarthritis, our integrated
                  protocol combines Regenerative Medicine, Fusion Homeopathy,
                  Topical Ayurvedic Pain Relieving Lotion, Low-Level Laser
                  Therapy, and Nutraceutical Supplements—alongside specialized
                  hair and skin solutions.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Interactive 8 Elements of Fusion Homeopathy */}
      <section className="mx-auto max-w-[1220px] px-5 pb-16 sm:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[#DDE5EE] bg-white p-6 sm:p-10">
            <span className="text-[11.5px] font-semibold tracking-[0.06em] text-[#D01820] uppercase">
              8 Key Elements
            </span>
            <h2 className="mt-1.5 text-[26px] font-normal text-[#14181C] sm:text-[32px]">
              What Fusion Homeopathy entails
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FUSION_ELEMENTS.map((el, idx) => {
                const active = selectedElement === idx
                return (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => setSelectedElement(idx)}
                    className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                      active
                        ? 'brand-gradient border-transparent text-white shadow-md'
                        : 'border-[#DDE5EE] bg-[#F6F8FB] text-[#14181C] hover:border-[#1898B8]'
                    }`}
                  >
                    <span
                      className={`text-[11.5px] font-semibold ${
                        active ? 'text-[#CBEAF5]' : 'text-[#1898B8]'
                      }`}
                    >
                      {el.number}
                    </span>
                    <h3 className="mt-2 text-[16px] font-semibold">
                      {el.title}
                    </h3>
                    <p
                      className={`mt-2 text-[13px] leading-relaxed ${
                        active ? 'text-[#E6F4F8]' : 'text-[#4C5661]'
                      }`}
                    >
                      {el.detail}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner />
    </div>
  )
}
