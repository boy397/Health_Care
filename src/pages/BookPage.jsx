import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Calendar, Check, Clock, Phone, User } from 'lucide-react'
import {
  BOOKING_DOCTORS,
  BOOKING_SLOTS,
  STUDIO_INFO,
  TREATMENTS,
} from '../data/studioData'

const STEPS = [
  { id: 1, label: 'Condition / Program' },
  { id: 2, label: 'Specialist' },
  { id: 3, label: 'Date & time' },
  { id: 4, label: 'Your details' },
]

export default function BookPage() {
  const [searchParams] = useSearchParams()
  const initialSlug = searchParams.get('treatment') || TREATMENTS[0].slug

  const [selectedSlug, setSelectedSlug] = useState(
    TREATMENTS.some((t) => t.slug === initialSlug)
      ? initialSlug
      : TREATMENTS[0].slug
  )
  const [selectedDoctorId, setSelectedDoctorId] = useState(BOOKING_DOCTORS[0].id)
  const [selectedDate, setSelectedDate] = useState('2026-12-17')
  const [selectedSlot, setSelectedSlot] = useState(BOOKING_SLOTS[1])
  const [patientName, setPatientName] = useState('')
  const [patientEmail, setPatientEmail] = useState('')
  const [patientPhone, setPatientPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const selectedTreatment =
    TREATMENTS.find((t) => t.slug === selectedSlug) || TREATMENTS[0]
  const selectedDoctor =
    BOOKING_DOCTORS.find((d) => d.id === selectedDoctorId) || BOOKING_DOCTORS[0]

  const currentStep = submitted
    ? 4
    : patientName && patientEmail
      ? 4
      : selectedSlot
        ? 3
        : 2

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-mono-canvas min-h-screen pb-20">
      <section className="mx-auto max-w-[1220px] px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="flex items-center gap-2 text-[12px] text-[#6E7885]">
          <Link to="/" className="hover:text-[#105090]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#14181C]">Book consultation</span>
        </div>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="animate-fade-up text-[38px] font-normal leading-[1.06] text-[#14181C] sm:text-[52px]">
              Book a{' '}
              <span className="brand-gradient-text font-medium">
                consultation
              </span>
            </h1>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[14.5px] leading-relaxed text-[#4C5661]">
              Select your health concern, preferred specialist, and time slot.
              Our clinic team at Dr. Paul’s Homeozone will confirm your
              diagnostic and constitutional consultation shortly.
            </p>
          </div>
        </div>

        {/* Step Progress Strip */}
        <div className="mt-9 grid grid-cols-2 gap-3 border-y border-[#DDE5EE] py-4 sm:grid-cols-4">
          {STEPS.map((step) => {
            const active = currentStep >= step.id
            return (
              <div key={step.id} className="flex items-center gap-2.5">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11.5px] font-semibold transition-colors ${
                    active
                      ? 'brand-gradient text-white'
                      : 'bg-[#E6EDF4] text-[#6E7885]'
                  }`}
                >
                  {step.id}
                </span>
                <span
                  className={`text-[13px] ${
                    active ? 'font-semibold text-[#14181C]' : 'text-[#6E7885]'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>

        {submitted ? (
          <div className="animate-fade-up mt-10 rounded-3xl border border-[#CBEAF5] bg-white p-8 shadow-sm sm:p-12">
            <div className="brand-gradient flex h-12 w-12 items-center justify-center rounded-full text-white">
              <Check className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-[28px] font-normal text-[#14181C] sm:text-[34px]">
              Consultation request received
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#4C5661]">
              Thank you, <span className="font-semibold text-[#14181C]">{patientName}</span>.
              We have received your request for{' '}
              <span className="font-semibold text-[#105090]">
                {selectedTreatment.title}
              </span>{' '}
              with <span className="font-semibold">{selectedDoctor.name}</span> on{' '}
              <span className="font-semibold">{selectedDate}</span> at{' '}
              <span className="font-semibold">{selectedSlot}</span>.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="brand-gradient rounded-full px-5 py-2.5 text-[13px] font-semibold text-white"
              >
                Book another visit
              </button>
              <Link
                to="/"
                className="rounded-full border border-[#DDE5EE] bg-[#F6F8FB] px-5 py-2.5 text-[13px] font-medium text-[#14181C] hover:border-[#105090]"
              >
                Return home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {/* Step 1: Condition / Treatment */}
              <div className="rounded-2xl border border-[#DDE5EE] bg-white p-6">
                <h2 className="text-[17px] font-semibold text-[#14181C]">
                  1. Choose condition or program
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {TREATMENTS.map((item) => {
                    const active = item.slug === selectedSlug
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedSlug(item.slug)}
                        className={`rounded-xl border p-4 text-left transition-all ${
                          active
                            ? 'border-[#105090] bg-[#E6F4F8]'
                            : 'border-[#DDE5EE] bg-white hover:border-[#1898B8]'
                        }`}
                      >
                        <p className="text-[11px] font-semibold text-[#1898B8] uppercase">
                          {item.category}
                        </p>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#14181C]">
                          {item.title}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 2: Specialist */}
              <div className="rounded-2xl border border-[#DDE5EE] bg-white p-6">
                <h2 className="text-[17px] font-semibold text-[#14181C]">
                  2. Preferred specialist
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {BOOKING_DOCTORS.map((doc) => {
                    const active = doc.id === selectedDoctorId
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setSelectedDoctorId(doc.id)}
                        className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                          active
                            ? 'border-[#105090] bg-[#E6F4F8]'
                            : 'border-[#DDE5EE] bg-white hover:border-[#1898B8]'
                        }`}
                      >
                        <User className="h-4 w-4 shrink-0 text-[#105090]" />
                        <div>
                          <p className="text-[14px] font-semibold text-[#14181C]">
                            {doc.name}
                          </p>
                          <p className="text-[12px] text-[#6E7885]">
                            {doc.specialty}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 3: Date & Time */}
              <div className="rounded-2xl border border-[#DDE5EE] bg-white p-6">
                <h2 className="text-[17px] font-semibold text-[#14181C]">
                  3. Preferred date & time
                </h2>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#4C5661]">
                      <Calendar className="h-3.5 w-3.5 text-[#105090]" />
                      Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full rounded-xl border border-[#DDE5EE] bg-[#F6F8FB] px-3.5 py-2.5 text-[14px] text-[#14181C] focus:border-[#105090] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#4C5661]">
                      <Clock className="h-3.5 w-3.5 text-[#105090]" />
                      Time slot
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {BOOKING_SLOTS.map((slot) => {
                        const active = slot === selectedSlot
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-lg border py-2 text-[12px] font-medium transition-colors ${
                              active
                                ? 'brand-gradient border-transparent text-white'
                                : 'border-[#DDE5EE] bg-[#F6F8FB] text-[#4C5661] hover:border-[#1898B8]'
                            }`}
                          >
                            {slot}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Patient Details */}
              <div className="rounded-2xl border border-[#DDE5EE] bg-white p-6">
                <h2 className="text-[17px] font-semibold text-[#14181C]">
                  4. Your details
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[12.5px] font-medium text-[#4C5661]">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#DDE5EE] bg-[#F6F8FB] px-3.5 py-2.5 text-[14px] focus:border-[#105090] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[12.5px] font-medium text-[#4C5661]">
                      Email address *
                    </label>
                    <input
                      type="email"
                      required
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#DDE5EE] bg-[#F6F8FB] px-3.5 py-2.5 text-[14px] focus:border-[#105090] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-[12.5px] font-medium text-[#4C5661]">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+91 98300 00000"
                      className="w-full rounded-xl border border-[#DDE5EE] bg-[#F6F8FB] px-3.5 py-2.5 text-[14px] focus:border-[#105090] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-[12.5px] font-medium text-[#4C5661]">
                      Symptoms or health notes (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Briefly describe your condition or duration..."
                      className="w-full rounded-xl border border-[#DDE5EE] bg-[#F6F8FB] px-3.5 py-2.5 text-[14px] focus:border-[#105090] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 rounded-2xl border border-[#DDE5EE] bg-white p-6 shadow-sm">
                <span className="text-[11px] font-semibold tracking-[0.06em] text-[#D01820] uppercase">
                  Appointment Summary
                </span>
                <h3 className="mt-2 text-[20px] font-semibold text-[#14181C]">
                  {selectedTreatment.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#6E7885]">
                  {selectedTreatment.category} · {selectedTreatment.duration}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#EDF3F8] pt-4 text-[13.5px]">
                  <div className="flex justify-between">
                    <span className="text-[#6E7885]">Specialist</span>
                    <span className="font-medium text-[#14181C]">
                      {selectedDoctor.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E7885]">Date</span>
                    <span className="font-medium text-[#14181C]">
                      {selectedDate}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E7885]">Time</span>
                    <span className="font-medium text-[#14181C]">
                      {selectedSlot}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="brand-gradient mt-6 w-full rounded-full py-3 text-[13.5px] font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  Confirm consultation request
                </button>

                <div className="mt-5 flex items-center gap-2 border-t border-[#EDF3F8] pt-4 text-[12.5px] text-[#4C5661]">
                  <Phone className="h-3.5 w-3.5 text-[#105090]" />
                  <span>Need help? Call {STUDIO_INFO.phone}</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}
