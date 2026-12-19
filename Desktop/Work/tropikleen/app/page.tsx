'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Sora } from 'next/font/google';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

type Category = 'Auto' | 'Interior' | 'Home & Office';

interface ServiceSection {
  id: string;
  category: Category;
  title: string;
  description: string;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  highlights: string[];
}

const serviceData: ServiceSection[] = [
  {
    id: 'auto',
    category: 'Auto',
    title: 'Auto Detailing',
    description:
      'Exterior foam wash, hand wax, decontamination, and rim detailing to bring out a high-gloss showroom finish.',
    mediaType: 'video',
    mediaSrc: '/videos/4822556-uhd_3840_2160_30fps.mp4',
    highlights: ['Exterior Foam Wash', 'Paint Protection & Sealant', 'Rim & Tire Shine'],
  },
  {
    id: 'interior',
    category: 'Interior',
    title: 'Car Interior Detailing',
    description:
      'Deep steam extraction, upholstery stain removal, leather conditioning, and interior cabin sanitization.',
    mediaType: 'video',
    mediaSrc: '/videos/4823675-uhd_3840_2160_30fps.mp4',
    highlights: ['Steam Cleaning & Extraction', 'Odor Neutralization', 'Dashboard & Trim UV Care'],
  },
  {
    id: 'home-office',
    category: 'Home & Office',
    title: 'Home & Office Cleaning',
    description:
      'Specialized deep cleaning services for living rooms, carpets, couches, and commercial office spaces.',
    mediaType: 'video',
    mediaSrc: '/videos/4201876-uhd_3840_2160_25fps.mp4',
    highlights: ['Sofa & Upholstery Deep Clean', 'Carpet Sanitization', 'Flexible Schedules'],
  },
];

const faqData = [
  {
    q: 'How long does a vehicle interior detail take?',
    a: 'Usually between 2.5 to 4 hours depending on the size and interior condition.',
  },
  {
    q: 'Do I need to supply water or power?',
    a: 'We confirm access requirements upon booking. Contact us directly to discuss site requirements.',
  },
];

const reviewData = [
  {
    name: 'M. Khan',
    rating: 5,
    comment: 'Top quality interior steam cleaning! Removed stubborn stains from my seats easily.',
  },
  {
    name: 'S. Rampersad',
    rating: 5,
    comment: 'Very professional detailing service. The exterior shine lasted for weeks.',
  },
];

/* ---------- Small helpers ---------- */

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="mr-3 h-4 w-4 flex-shrink-0 text-[#D7263D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="h-5 w-5 text-[#D7263D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg className="h-5 w-5 text-[#D7263D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />
    </svg>
  );
}

/* ---------- Page ---------- */

export default function AutoCareHome() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const navLink =
    'relative py-2 transition-colors hover:text-[#D7263D] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#D7263D] after:transition-all after:duration-300 hover:after:w-full';

  return (
    <div
      className={`${sora.className} min-h-screen bg-gradient-to-b from-white via-rose-50 to-red-100 text-[#2B0A10] antialiased`}
    >
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-red-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-3">
          <nav className="flex items-center space-x-8 text-sm font-semibold tracking-wide text-[#2B0A10]">
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center space-x-1 py-2 transition-colors hover:text-[#D7263D]">
                <span>Services</span>
                <svg
                  className={`h-4 w-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`absolute left-0 top-full w-52 origin-top rounded-xl border border-red-100 bg-white p-2 shadow-xl transition-all duration-200 motion-reduce:transition-none ${
                  isServicesOpen
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-2 opacity-0'
                }`}
              >
                {[
                  { href: '#auto', label: 'Auto', color: 'bg-[#D7263D]' },
                  { href: '#interior', label: 'Interior', color: 'bg-[#8E1B2B]' },
                  { href: '#home-office', label: 'Home & Office', color: 'bg-[#F28B94]' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group flex items-center rounded-lg px-4 py-2.5 transition-colors hover:bg-rose-50 hover:text-[#D7263D]"
                  >
                    <span className={`mr-3 h-2 w-2 rounded-full ${item.color} transition-transform group-hover:scale-125`} />
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <a href="#about" className={navLink}>About</a>
            <a href="#reviews" className={navLink}>Reviews</a>
            <a href="#faqs" className={navLink}>FAQs</a>
            <a href="#contact" className={navLink}>Contact</a>
          </nav>
        </div>
      </header>

      {/* 2. HERO WORDMARK */}
      <section className="relative overflow-hidden border-b border-red-100 bg-gradient-to-br from-white via-white to-red-200 py-20 text-center">
        {/* soft animated glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-pulse rounded-full bg-[#D7263D]/20 blur-3xl motion-reduce:animate-none" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 animate-pulse rounded-full bg-red-300/20 blur-3xl motion-reduce:animate-none" />

        <Reveal>
          <div className="relative mx-auto max-w-4xl px-6">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#D7263D]">
              Trinidad &amp; Tobago
            </p>
            <h1 className="mt-4 bg-gradient-to-r from-[#2B0A10] via-[#D7263D] to-[#8E1B2B] bg-clip-text text-6xl font-extrabold tracking-tight text-transparent sm:text-7xl md:text-8xl">
              Auto Care
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Premium detailing for your vehicle, home, and office.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-[#D7263D] px-8 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-red-300/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B71C32] hover:shadow-xl motion-reduce:transition-none"
            >
              Book Now
            </a>
          </div>
        </Reveal>
      </section>

      {/* 3. MAIN CONTENT */}
      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16">
        {/* SERVICES */}
        {serviceData.map((service, index) => (
          <Reveal key={service.id}>
            <section
              id={service.id}
              className="group scroll-mt-24 rounded-3xl border border-red-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-200/50 motion-reduce:transition-none"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
                <div
                  className={`relative h-72 w-full overflow-hidden rounded-2xl bg-zinc-900 ${
                    index % 2 !== 0 ? 'lg:order-2' : ''
                  }`}
                >
                  <video
                    src={service.mediaSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="pointer-events-none h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>

                <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                  <span className="rounded-md bg-[#D7263D]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#D7263D]">
                    Service 0{index + 1}
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2B0A10]">{service.title}</h2>
                  <p className="mt-3 leading-relaxed text-zinc-600">{service.description}</p>
                  <ul className="mt-6 space-y-2.5">
                    {service.highlights.map((h, i) => (
                      <li key={i} className="flex items-center text-sm font-semibold text-[#2B0A10]">
                        <CheckIcon />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>
        ))}

        {/* ABOUT */}
        <Reveal>
          <section
            id="about"
            className="scroll-mt-24 rounded-3xl border border-red-100 bg-white p-12 text-center shadow-sm"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-[#2B0A10]">About Auto Care</h2>
            <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-zinc-600">
              Dedicated to high-grade auto detailing, upholstery steam extraction, and property care across Trinidad &
              Tobago. We focus on precision, quality products, and restoring freshness to your vehicle and home.
            </p>
          </section>
        </Reveal>

        {/* REVIEWS */}
        <section id="reviews" className="scroll-mt-24">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#2B0A10]">Client Reviews</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {reviewData.map((r, idx) => (
              <Reveal key={idx} delay={idx * 120}>
                <div className="h-full rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-200/50 motion-reduce:transition-none">
                  <div className="flex space-x-0.5">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">&ldquo;{r.comment}&rdquo;</p>
                  <p className="mt-4 text-xs font-bold tracking-wide text-[#2B0A10]">{r.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQS */}
        <section id="faqs" className="scroll-mt-24">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#2B0A10]">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="mx-auto mt-8 max-w-3xl space-y-4">
            {faqData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={idx} delay={idx * 100}>
                  <div className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between p-5 text-left font-bold text-[#2B0A10]"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <svg
                        className={`h-5 w-5 flex-shrink-0 text-[#D7263D] transition-transform duration-300 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-red-100 px-5 pb-5 pt-3 text-sm text-zinc-600">{faq.a}</div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <Reveal>
          <section
            id="contact"
            className="scroll-mt-24 rounded-3xl border border-red-100 bg-gradient-to-br from-white to-red-50 p-12 text-center shadow-sm"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-[#2B0A10]">Contact Us</h2>
            <p className="mt-2 text-zinc-600">Reach out to us directly for bookings and availability.</p>
            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl bg-white px-8 py-4 font-semibold text-[#2B0A10] shadow-sm">
              <span className="flex items-center space-x-2">
                <PinIcon />
                <span>Trinidad &amp; Tobago</span>
              </span>
              <span className="hidden text-red-200 sm:inline">|</span>
              <span className="flex items-center space-x-2">
                <ChatIcon />
                <span>Direct Message / WhatsApp</span>
              </span>
            </div>
          </section>
        </Reveal>
      </main>
    </div>
  );
}