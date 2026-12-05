import {
  ShieldCheckIcon,
  HomeIcon,
  KeyIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  DocumentTextIcon,
  ArrowTrendingUpIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";
import {
  clinic,
  hoursNote,
  serviceGroups,
  sampleProperties,
  faqs,
  heroImage,
  keysImage,
} from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";

const GROUP_ICONS = [
  HomeIcon,
  KeyIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  DocumentTextIcon,
  ArrowTrendingUpIcon,
];

/** The roofline — the Adil Estate motif. A single house-roof chevron. */
function Roofline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 40"
      fill="none"
      className={`roofline ${className ?? ""}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M 0 34 L 600 6 L 1200 34"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <svg
        viewBox="0 0 44 14"
        fill="none"
        className="roofline-small mb-4 text-accent"
        aria-hidden="true"
      >
        <path
          d="M 2 11 L 22 3 L 42 11"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);

  return (
    <div id="top">
      {/* ---------- HERO (photo-led) ---------- */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-ice to-mist"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-800 shadow-sm">
                <ShieldCheckIcon className="h-4 w-4 text-accent" aria-hidden="true" />
                DHA-registered dealer · R.P. 5/234
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                Your next home in DHA starts with a dealer you can trust.
              </h1>
              <div className="mt-5 animate-hero-photo animate-hero-delay-2 md:hidden">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-auto w-full rounded-2xl shadow-xl"
                />
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                Adil Estate is a DHA-registered property dealership in DHA
                Phase 6, Lahore — buying, selling and renting houses, plots
                and apartments across DHA. Owners Adil Qayyum &amp; Rashid
                Qayyum deal with you directly.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to enquire
                </a>
                <a
                  href={`tel:${clinic.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-navy-800 px-7 py-3 font-bold text-navy-800 transition duration-300 hover:-translate-y-0.5 hover:bg-navy-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  DHA-registered dealer
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Owners by name — Adil &amp; Rashid Qayyum
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  Office in DHA Phase 6
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="flex items-center gap-1.5 text-lg font-extrabold text-ink">
                  <ShieldCheckIcon className="h-5 w-5 text-accent" aria-hidden="true" />
                  DHA-registered
                </p>
                <p className="text-sm text-muted">
                  R.P. 5/234 · DHA official list
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Roofline divider strip — the Adil Estate motif, under the hero. */}
        <div className="text-accent">
          <div className="container-responsive pb-4">
            <Roofline />
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- MEET THE OWNERS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="owners-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Meet the owners"
              intro="Adil Qayyum and Rashid Qayyum — the two owners named on the DHA registered-dealer list. You deal with the owners themselves, not a chain of agents."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[clinic.owners.lead, clinic.owners.partner].map((owner, i) => (
              <Reveal key={owner.name} delay={i as 0 | 1} variant={i === 0 ? "left" : "right"}>
                <article className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                  <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-navy-800 font-display text-2xl font-bold text-white">
                    {owner.initials}
                  </span>
                  <h3 id={i === 0 ? "owners-heading" : undefined} className="mt-5 font-display text-2xl font-bold text-ink">
                    {owner.name}
                  </h3>
                  <p className="mt-1 font-semibold text-navy-700">{owner.title}</p>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{owner.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 border-t border-navy-100 bg-navy-50/60 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="Buy, sell or rent — all in one office"
              intro="From finding your next home to selling the one you have — the services a DHA dealer is actually used for, done by the owners themselves."
            />
          </Reveal>

          {/* Featured services — photo-topped cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{group.blurb}</p>
                      <ul className="mt-4 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                            <CheckCircleIcon
                              className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={clinic.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                      >
                        WhatsApp to enquire
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED PROPERTIES (SAMPLES — clearly labelled) ---------- */}
      <section id="properties" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="properties-heading">
        <div className="container-responsive">
          <Reveal>
            <SectionHeading
              title="The kind of homes we deal in"
              intro="The properties below are samples — examples of the kind of homes, plots and apartments this office deals in. They are not live listings. WhatsApp us and we will tell you what is actually available today."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {sampleProperties.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) as 0 | 1 | 2}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={1600}
                      height={1067}
                      loading="lazy"
                      className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                      Sample property
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 font-medium text-muted">
                      <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                      {p.area}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      Sample — illustrative only. Ask us what is available
                      in {p.area} today.
                    </p>
                    <a
                      href={clinic.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center font-bold text-navy-800 underline-offset-4 hover:underline"
                    >
                      Ask what is available
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY US (dark band) ---------- */}
      <section id="why" className="scroll-mt-24 bg-navy-900 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <div>
              <svg
                viewBox="0 0 44 14"
                fill="none"
                className="roofline-small mb-4 text-accent"
                aria-hidden="true"
              >
                <path
                  d="M 2 11 L 22 3 L 42 11"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h2 id="why-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                A registered dealer, with the owners&apos; names on the door.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-100">
                Adil Estate is on the DHA official registered-dealer list —
                not a nameless listing, not a middleman. You walk into the
                Phase 6 office, or you WhatsApp the owners directly, and the
                same two people look after your deal from the first call to
                the final signature.
              </p>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp to enquire
              </a>
              <div className="mt-8 overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={keysImage.src}
                  alt={keysImage.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <ul className="space-y-5">
              {[
                {
                  title: "DHA-registered, on the official list",
                  body: "Adil Estate is a DHA-registered dealership (R.P. 5/234). That registration is public — you can check it — and it is the first thing a buyer or seller should ask any dealer.",
                },
                {
                  title: "You deal with the owners",
                  body: "Adil Qayyum and Rashid Qayyum are the named owners. No chain of agents passing your file along, no one who disappears after the first call.",
                },
                {
                  title: "Honest valuations, plain advice",
                  body: "We will tell you what your property is actually worth, and where the value is in DHA right now — including when the answer is to wait.",
                },
                {
                  title: "Paperwork, done properly",
                  body: "Files, transfers, NOCs and DHA procedures — we walk you through every step, so a deal does not get stuck halfway over a missing document.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <CheckCircleIcon
                      className="mt-1 h-6 w-6 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="mt-1 leading-relaxed text-navy-100">{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="how-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading
                title="How it works — three simple steps"
                intro="Whether you are buying, selling or renting, the process is the same — and you will know exactly where you stand at every step."
              />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — a house to buy, a property to sell, or a place to rent. Your area, your budget, your timeline.",
                },
                {
                  title: "We find the right options",
                  body: "We shortlist genuine options, arrange viewings, or value your property — and we tell you plainly what is worth your time.",
                },
                {
                  title: "Deal done, paperwork sorted",
                  body: "Negotiation, agreement, and the DHA paperwork — files, transfers and NOCs — walked through step by step until the deal is complete.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-lg font-extrabold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{step.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">Before you call, it helps to know</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "What you are looking for — house, plot or apartment",
                  "The area — a DHA phase, or a sector you prefer",
                  "Your budget — a range is fine, it does not have to be exact",
                  "Your timeline — moving this month, or just looking around",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-muted">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Do not know some of these yet? That is fine — tell us what
                you do know, and we will work the rest out with you.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- ENQUIRE ---------- */}
      <section id="book" className="scroll-mt-24 border-y border-navy-100 bg-navy-50 py-16 md:py-24" aria-labelledby="book-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Enquire about a property"
                  intro="Fill in the form and it lands directly in the agency's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
                />
              </Reveal>
              <p className="mt-6 flex items-center gap-3 text-lg font-bold text-navy-800">
                <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
                <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  WhatsApp {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-center gap-3 text-lg font-bold text-navy-800">
                <PhoneIcon className="h-6 w-6" aria-hidden="true" />
                <a href={`tel:${clinic.phoneTel}`} className="underline-offset-4 hover:underline">
                  {clinic.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {hoursNote}
              </p>
              <p className="mt-3 flex items-start gap-3 text-muted">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {clinic.address}
              </p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
              <BookForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
            <SectionHeading
              title="Questions buyers and sellers ask"
              intro="Answers from the agency's public information. Anything else — call or WhatsApp and ask."
            />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
                <details className="group border-t border-slate-200 py-5 last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <Reveal>
                <SectionHeading
                  title="Visit the office"
                  intro="69 CCA-1 Commercial Area, DHA Phase 6, Lahore."
                />
              </Reveal>
              <dl className="mt-8 space-y-4">
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Office hours</dt>
                  <dd className="text-right text-muted">Call / WhatsApp for timings</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Phone / WhatsApp</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.phoneDisplay}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Also reachable</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{clinic.altPhoneDisplay} (Rashid Qayyum)</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">DHA registration</dt>
                  <dd className="text-right text-muted">R.P. 5/234</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="font-bold text-ink">Owners</dt>
                  <dd className="text-right text-muted">Adil Qayyum &amp; Rashid Qayyum</dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="rounded-2xl bg-navy-800 p-6 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8">
              <h3 className="font-display text-xl font-bold">Getting here</h3>
              <p className="mt-3 leading-relaxed text-navy-100">
                {clinic.address}. In the CCA-1 Commercial Area of DHA
                Phase 6 — call or WhatsApp us if you need directions, or
                to fix a time to visit.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-navy-900 transition-colors hover:bg-navy-50"
                >
                  <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-navy-100">
                <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                DHA-registered dealer — R.P. 5/234.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-navy-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <div className="text-accent">
          <div className="container-responsive pb-10">
            <Roofline />
          </div>
        </div>
        <Reveal>
          <div className="container-responsive max-w-3xl text-center md:text-left">
            <h2 id="closing-heading" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Looking for a home in DHA? WhatsApp us.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-navy-100 md:mx-0">
              WhatsApp us and tell us what you are looking for — a house to
              buy, a property to sell, or a place to rent — and we will take
              it from there.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start">
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp {clinic.phoneDisplay}
              </a>
              <a
                href="#book"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Send an enquiry
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
