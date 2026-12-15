import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import Reveal from '../components/Reveal'
import { TEAM_MEMBERS } from '../data/studioData'

export default function TeamPage() {
  return (
    <div className="bg-mono-canvas min-h-screen">
      <section className="mx-auto max-w-[1220px] px-5 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">Specialists</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="animate-fade-up text-[38px] font-normal leading-[1.06] text-[#14181C] sm:text-[52px]">
              The specialists
              <br />
              <span className="brand-gradient-text font-medium">
                behind your care
              </span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-relaxed text-[#4C5661]">
              Led by Dr. Paul since 2007, our multidisciplinary team unites
              constitutional homeopaths, skin & hair specialists, nutritional
              advisors, and diagnostic coordinators.
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#DDE5EE] bg-white shadow-sm">
          <img
            src="/images/team-group.jpg"
            alt="Dr. Paul's Homeozone clinical team"
            className="aspect-[16/8] w-full object-cover object-top"
          />
        </div>
      </section>

      {/* Clinicians Grid */}
      <section className="mx-auto max-w-[1220px] px-5 pb-16 sm:px-8">
        <div className="grid gap-6 border-t border-[#DDE5EE] pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 70}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DDE5EE] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1898B8] hover:shadow-md">
                <div>
                  <span className="inline-block rounded-full bg-[#E6F4F8] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#105090]">
                    {member.years}
                  </span>
                  <h2 className="mt-3 text-[20px] font-semibold text-[#14181C]">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-[13.5px] font-medium text-[#1898B8]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#4C5661]">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#EDF3F8] pt-4">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full bg-[#F6F8FB] px-2.5 py-1 text-[11.5px] font-medium text-[#4C5661]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        eyebrow="Choose your specialist"
        title="Consult with a Fusion Homeopathy expert"
        description="Select a specialist when you book your consultation online."
      />
    </div>
  )
}
