import Link from "next/link";
import LiquidGlassSurface from "../components/glass/LiquidGlassSurface";
import ServicesSection from "../components/ServicesSection";

export const metadata = {
  title: "Sadade | خدمات إبداعية ورقمية",
  description:
    "نصمم ونطبع وننتج حلولاً إبداعية تساعد أعمالك على النمو والظهور.",
};

export default function HomePage() {
  return (
    <main className="bg-transparent text-slate-100">
      <div className="relative overflow-hidden bg-[#081222] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-28 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"
        />

        <header className="relative z-10 px-4 pt-5 sm:px-8 sm:pt-8">
          <LiquidGlassSurface
            radius={999}
            blur={20}
            tint="rgba(255, 255, 255, 0.08)"
            refractionStrength={0.16}
            className="mx-auto max-w-7xl px-4 py-3 sm:px-7"
          >
            <nav
              aria-label="التنقل الرئيسي"
              className="flex items-center justify-between gap-4"
            >
              <Link
                href="/"
                dir="ltr"
                className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-white"
                aria-label="Sadade - الرئيسية"
              >
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(129,140,248,0.8)]"
                />
                Sadade
              </Link>

              <div className="flex items-center text-xs font-medium text-slate-200 sm:text-sm">
                <Link
                  href="#services"
                  className="transition-colors hover:text-white"
                >
                  الخدمات
                </Link>
              </div>

              <Link
                href="/request"
                className="shrink-0 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5"
              >
                اطلب خدمة
              </Link>
            </nav>
          </LiquidGlassSurface>
        </header>

        <section className="relative mx-auto flex min-h-[650px] max-w-7xl flex-col items-center justify-center px-5 pb-20 pt-28 text-center sm:min-h-[740px] sm:px-8">
          <LiquidGlassSurface
            radius={999}
            blur={16}
            tint="rgba(255, 255, 255, 0.09)"
            className="mb-7 px-4 py-2 text-sm font-medium text-indigo-100"
          >
            نصنع أفكارك، ونمنحها حضوراً
          </LiquidGlassSurface>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl sm:leading-[1.2] lg:text-7xl">
            حلول إبداعية
            <span className="mt-2 block bg-gradient-to-l from-indigo-200 to-cyan-200 bg-clip-text text-transparent">
              تصنع حضورك الرقمي
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            من الفكرة إلى التنفيذ، نجمع التصميم والتقنية والطباعة لنساعدك على
            تقديم عملك بصورة تليق به.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/request"
              className="rounded-full bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-950/30 transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              اطلب خدمتك الآن
            </Link>
            <Link
              href="#services"
              className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              اكتشف خدماتنا
            </Link>
          </div>

          <a
            href="#services"
            aria-label="انتقل إلى الخدمات"
            className="absolute bottom-8 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-slate-100 transition-colors hover:bg-white/10"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="m7 10 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </section>
      </div>

      <ServicesSection />

      <footer
        id="about"
        className="relative isolate overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#0f2242] to-[#0b1a33] px-4 py-7 text-slate-300"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-violet-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/4 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-sky-500/15 blur-3xl"
        />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-slate-300 sm:flex-row">
          <span dir="ltr" className="font-bold tracking-tight text-white">
            Sadade
          </span>
          <p>© Sadade 2026. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </main>
  );
}
