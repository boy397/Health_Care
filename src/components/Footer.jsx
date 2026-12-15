import { Link } from 'react-router-dom'
import { STUDIO_INFO } from '../data/studioData'

export default function Footer() {
  return (
    <footer className="border-t border-[#DDE5EE] bg-white text-[#14181C]">
      <div className="mx-auto max-w-[1220px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <img
                src="/images/logo.png"
                alt="Dr. Paul's Homeozone — Fusion Homeopathy Clinic"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#4C5661]">
              Established in {STUDIO_INFO.founded}, Dr. Paul’s Homeozone is a
              Fusion Homeopathy Clinic integrating classical constitutional
              remedies with modern diagnostics, nutritional medicine, and
              gentle multi-modality care.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="text-[12px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
                Clinic
              </h4>
              <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#4C5661]">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#1898B8]">
                    Fusion Homeopathy
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="transition-colors hover:text-[#1898B8]">
                    Our Specialists
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="transition-colors hover:text-[#1898B8]">
                    Health Journal
                  </Link>
                </li>
                <li>
                  <Link to="/book" className="transition-colors hover:text-[#1898B8]">
                    Book Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[12px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
                Treatments
              </h4>
              <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#4C5661]">
                <li>
                  <Link to="/treatments" className="transition-colors hover:text-[#1898B8]">
                    All Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/treatments/comprehensive-skin-wellness"
                    className="transition-colors hover:text-[#1898B8]"
                  >
                    Skin Wellness
                  </Link>
                </li>
                <li>
                  <Link
                    to="/treatments/hair-solutions"
                    className="transition-colors hover:text-[#1898B8]"
                  >
                    Alopecia & Hair
                  </Link>
                </li>
                <li>
                  <Link
                    to="/treatments/joint-bone-osteoarthritis"
                    className="transition-colors hover:text-[#1898B8]"
                  >
                    Osteoarthritis & Joints
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[12px] font-semibold tracking-[0.06em] text-[#105090] uppercase">
                Visit Us
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] text-[#4C5661]">
                <li>{STUDIO_INFO.address}</li>
                <li>{STUDIO_INFO.phone}</li>
                <li>Mon–Sat · 09:30 – 20:00</li>
                <li>{STUDIO_INFO.email}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DDE5EE] pt-6 text-[12px] text-[#6E7885] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Dr. Paul’s Homeozone — Fusion Homeopathy
            Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D01820]" />
              Est. {STUDIO_INFO.founded}
            </span>
            <span>Safe · Gentle · Research-Based</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
