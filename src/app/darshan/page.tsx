"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Star,
  Users,
} from "lucide-react";
import { locations } from "@/mock-data/locations";
import { packages } from "@/mock-data/packages";

const vipTheme = {
  "--vip-ink": "#1b120c",
  "--vip-ink-95": "rgba(27, 18, 12, 0.95)",
  "--vip-ink-70": "rgba(27, 18, 12, 0.7)",
  "--vip-ink-60": "rgba(27, 18, 12, 0.6)",
  "--vip-cream": "#fff6ea",
  "--vip-sand": "#f7e3cb",
  "--vip-sand-70": "rgba(247, 227, 203, 0.7)",
  "--vip-gold": "#f3a23b",
  "--vip-gold-30": "rgba(243, 162, 59, 0.3)",
  "--vip-ember": "#d65a1f",
  "--vip-ember-40": "rgba(214, 90, 31, 0.4)",
  "--vip-ruby": "#8a3418",
  "--vip-shadow": "rgba(39, 19, 8, 0.35)",
} as CSSProperties;

const stats = [
  { label: "Pilgrims Served", value: "2.4L+" },
  { label: "Avg. Queue Time", value: "18 min" },
  { label: "Verified Hosts", value: "500+" },
  { label: "5-Star Reviews", value: "38k+" },
];

const benefits = [
  {
    title: "Official VIP Quota",
    description: "Darshan slots issued through authorized temple partners.",
    icon: Star,
  },
  {
    title: "Assisted Entry",
    description: "Dedicated host escorts you from reporting point to exit.",
    icon: Users,
  },
  {
    title: "Time-Smart Visits",
    description: "Skip hours in queues with priority access windows.",
    icon: Clock,
  },
  {
    title: "Seamless Travel",
    description: "Premium AC buses with on-time pickups and live tracking.",
    icon: MapPin,
  },
];

const steps = [
  {
    title: "Choose Temple & Date",
    description: "Pick a temple, select your date, and reserve the slot.",
  },
  {
    title: "Get Instant Confirmation",
    description: "Receive a verified VIP pass and reporting instructions.",
  },
  {
    title: "Priority Darshan Entry",
    description: "Host assists you through priority lanes and seva counters.",
  },
  {
    title: "Return With Peace",
    description: "Relax on your return journey with meals and support.",
  },
];

const destinations = [
  {
    id: "tirupati",
    title: "Tirupati Balaji VIP Darshan",
    image: "/images/packages/tirupati.png",
    duration: "2D / 1N",
    from: "Bangalore",
    price: "₹4,500",
    badge: "Best Seller",
    link: "/packages/pkg_tirupati_special",
  },
  {
    id: "kashi",
    title: "Kashi Vishwanath VIP Access",
    image: "/images/packages/varanasi.png",
    duration: "4D / 3N",
    from: "Varanasi",
    price: "₹12,500",
    badge: "Spiritual Classic",
    link: "/packages/pkg_kashi_ayodhya",
  },
  {
    id: "kedarnath",
    title: "Kedarnath Priority Darshan",
    image: "/images/packages/kedarnath.png",
    duration: "10D / 9N",
    from: "Haridwar",
    price: "₹24,999",
    badge: "High Altitude",
    link: "/packages/pkg_chardham",
  },
];

const faqs = [
  {
    question: "Is VIP Darshan officially approved?",
    answer:
      "Yes. We work with authorized partners and verified quotas for each temple.",
  },
  {
    question: "What documents are required?",
    answer:
      "Carry a valid government ID and the confirmation pass you receive after booking.",
  },
  {
    question: "Can I reschedule my slot?",
    answer:
      "Yes, rescheduling is available up to 48 hours before the chosen date.",
  },
  {
    question: "Are meals and transport included?",
    answer:
      "Most VIP packages include meals and premium transport. Exact inclusions are shown during booking.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function VipDarshanPage() {
  const vipPackage = packages.find((pkg) => pkg.id === "pkg_tirupati_special");
  const cities = locations.filter((loc) => loc.type === "city");
  const temples = locations.filter((loc) => loc.type === "temple");

  return (
    <div style={vipTheme} className="min-h-screen bg-[var(--vip-cream)] text-[var(--vip-ink)]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pb-24">
        <div className="absolute inset-0">
          <img
            src="/images/packages/tirupati.png"
            alt="VIP Darshan"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--vip-ink-95)] via-[var(--vip-ink-70)] to-transparent"></div>
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--vip-gold-30)] blur-3xl"></div>
          <div className="absolute bottom-12 left-12 h-40 w-40 rounded-full bg-[var(--vip-ember-40)] blur-3xl"></div>
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={reveal}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-white"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
              Sacred Priority Pass
            </span>
            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              VIP Darshan,
              <span className="block font-serif text-[var(--vip-gold)]">
                Without The Wait
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              Verified entry slots, guided assistance, and premium travel for
              India&apos;s most revered temples. Book your divine window in minutes.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/packages/pkg_tirupati_special"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--vip-gold)] px-6 py-3 text-sm font-semibold text-[var(--vip-ink)] shadow-[0_20px_50px_var(--vip-shadow)] transition-transform hover:-translate-y-0.5"
              >
                Reserve VIP Slot <ChevronRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-3 text-sm text-white/80">
                <Phone className="h-4 w-4 text-[var(--vip-gold)]" />
                24x7 Support: 1800 123 4567
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={reveal}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="rounded-3xl border border-white/30 bg-white/95 p-6 text-[var(--vip-ink)] shadow-[0_40px_80px_var(--vip-shadow)] backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
                  VIP Pass
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold">
                  Priority Darshan Booking
                </h2>
              </div>
              <span className="rounded-full bg-[var(--vip-sand)] px-3 py-1 text-xs font-semibold">
                Confirm in 30 min
              </span>
            </div>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="mt-6 space-y-4 text-sm"
            >
              <div>
                <label className="mb-2 block font-semibold">Departure City</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-[var(--vip-ember)]" />
                  <select
                    defaultValue=""
                    className="w-full rounded-xl border border-[var(--vip-sand)] bg-white py-3 pl-10 pr-4 focus:border-[var(--vip-ember)] focus:outline-none focus:ring-2 focus:ring-[var(--vip-ember)]/30"
                  >
                    <option value="" disabled>
                      Select city
                    </option>
                    {cities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}, {city.state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-2 block font-semibold">Temple</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-[var(--vip-ember)]" />
                  <select
                    defaultValue=""
                    className="w-full rounded-xl border border-[var(--vip-sand)] bg-white py-3 pl-10 pr-4 focus:border-[var(--vip-ember)] focus:outline-none focus:ring-2 focus:ring-[var(--vip-ember)]/30"
                  >
                    <option value="" disabled>
                      Select temple
                    </option>
                    {temples.map((temple) => (
                      <option key={temple.id} value={temple.id}>
                        {temple.name}, {temple.state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-semibold">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-[var(--vip-ember)]" />
                    <input
                      type="date"
                      className="w-full rounded-xl border border-[var(--vip-sand)] bg-white py-3 pl-10 pr-4 focus:border-[var(--vip-ember)] focus:outline-none focus:ring-2 focus:ring-[var(--vip-ember)]/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block font-semibold">Pilgrims</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-[var(--vip-ember)]" />
                    <select className="w-full rounded-xl border border-[var(--vip-sand)] bg-white py-3 pl-10 pr-4 focus:border-[var(--vip-ember)] focus:outline-none focus:ring-2 focus:ring-[var(--vip-ember)]/30">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} Pilgrim{num > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--vip-ember)] px-5 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Check Availability <ChevronRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-dashed border-[var(--vip-sand)] bg-[var(--vip-cream)] p-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--vip-ruby)]">
              Guaranteed slot or full refund
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative overflow-hidden bg-[var(--vip-cream)] py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(243,162,59,0.25),_transparent_60%)]"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ duration: 0.6 }}
            className="mb-10 max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
              Why VIP Darshan
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[var(--vip-ink)] sm:text-4xl">
              A calmer, faster, and more personal darshan experience
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={reveal}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-2xl border border-[var(--vip-sand)] bg-white p-6 shadow-[0_12px_40px_rgba(138,52,24,0.08)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--vip-sand)] text-[var(--vip-ruby)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-[var(--vip-ink-70)]">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-[var(--vip-sand-70)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
                Featured VIP Darshans
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[var(--vip-ink)] sm:text-4xl">
                Handpicked priority experiences
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--vip-ruby)]"
            >
              View all packages <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={reveal}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(138,52,24,0.12)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--vip-ruby)]">
                    {destination.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm uppercase tracking-[0.2em] text-white/70">
                      {destination.duration}
                    </p>
                    <h3 className="text-xl font-semibold">{destination.title}</h3>
                    <p className="text-sm text-white/80">Departing from {destination.from}</p>
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-[var(--vip-ruby)]">
                      <Star className="h-4 w-4 fill-[var(--vip-gold)] text-[var(--vip-gold)]" />
                      4.8 Rated
                    </div>
                    <div className="font-semibold text-[var(--vip-ink)]">
                      {destination.price}{" "}
                      <span className="text-xs text-[var(--vip-ink-60)]">per person</span>
                    </div>
                  </div>
                  <Link
                    href={destination.link}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--vip-ember)] px-5 py-2 text-sm font-semibold text-[var(--vip-ember)] transition-colors hover:bg-[var(--vip-ember)] hover:text-white"
                  >
                    View VIP Package <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[var(--vip-cream)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
                How It Works
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                A guided path from booking to bliss
              </h2>
              <p className="mt-4 text-[var(--vip-ink-70)]">
                Every VIP darshan booking comes with a human host, verified
                entry, and real-time updates so you can focus on your prayers.
              </p>

              {vipPackage && (
                <div className="mt-8 rounded-3xl border border-[var(--vip-sand)] bg-white p-6 shadow-[0_12px_40px_rgba(138,52,24,0.08)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
                    Featured Today
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold">
                    {vipPackage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--vip-ink-70)]">
                    {vipPackage.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[var(--vip-ember)]" />
                      {vipPackage.durationDays}D / {vipPackage.durationNights}N
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--vip-ember)]" />
                      VIP Darshan Included
                    </div>
                  </div>
                  <Link
                    href="/packages/pkg_tirupati_special"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--vip-ember)]"
                  >
                    Book this journey <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={reveal}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-[var(--vip-sand)] bg-white p-5 shadow-[0_10px_30px_rgba(138,52,24,0.06)]"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[var(--vip-sand)] text-lg font-semibold text-[var(--vip-ruby)]">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm text-[var(--vip-ink-70)]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Support */}
      <section className="bg-[var(--vip-sand-70)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
                  Questions
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                  Everything you need to know
                </h2>
              </div>
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border border-[var(--vip-sand)] bg-white p-5"
                >
                  <summary className="cursor-pointer text-sm font-semibold text-[var(--vip-ink)]">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm text-[var(--vip-ink-70)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="rounded-3xl border border-[var(--vip-sand)] bg-white p-8 shadow-[0_24px_60px_rgba(138,52,24,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--vip-ruby)]">
                Sacred Support
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold">Need a custom VIP plan?</h3>
              <p className="mt-3 text-sm text-[var(--vip-ink-70)]">
                Our pilgrimage concierges help with group darshan, senior
                citizen support, and custom travel routes.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[var(--vip-ember)]" />
                  <span className="font-semibold">Call: 1800 123 4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[var(--vip-ember)]" />
                  <span>Open daily, 6 AM - 11 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 text-[var(--vip-ember)]" />
                  <span>Dedicated host at every destination</span>
                </div>
              </div>
              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--vip-ruby)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
                Speak to a concierge <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
