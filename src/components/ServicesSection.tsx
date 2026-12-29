"use client";

import {
  BriefcaseBusiness,
  Clapperboard,
  Globe2,
  Palette,
  Printer,
  Share2,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import LiquidGlassSurface from "./glass/LiquidGlassSurface";

const services: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "خدمات رقمية",
    description:
      "تصميم مواقع إلكترونية، ومتاجر إلكترونية، وإدارة الحسابات الرقمية.",
    icon: Globe2,
  },
  {
    title: "حلول للشركات وأصحاب الأعمال",
    description:
      "حلول رقمية مخصصة تساعد على تنظيم العمل وزيادة الحضور الإلكتروني.",
    icon: BriefcaseBusiness,
  },
  {
    title: "طباعة الكتب والمجلات والملصقات",
    description:
      "طباعة بأحجام وأشكال مختلفة، بجودة عالية وبكميات صغيرة أو كبيرة.",
    icon: Printer,
  },
  {
    title: "إنتاج فيديوهات إعلانية",
    description:
      "فيديوهات احترافية للمؤسسات والأفراد للترويج للمنتجات والخدمات.",
    icon: Clapperboard,
  },
  {
    title: "تصميم الشعارات والهوية البصرية",
    description: "شعار ونظام ألوان وخطوط يعكس شخصية العلامة التجارية.",
    icon: Palette,
  },
  {
    title: "تصميم المنشورات لمواقع التواصل",
    description: "قوالب ومنشورات جاهزة لفيسبوك وإنستغرام.",
    icon: Share2,
  },
];

export default function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative isolate scroll-mt-8 overflow-hidden bg-linear-to-b from-[#071c17] via-[#0b2c22] to-[#0d392b] px-4 py-20 text-white sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-24 -z-10 h-112 w-md rounded-full bg-emerald-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-1/3 -z-10 h-112 w-md rounded-full bg-green-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/3 -z-10 h-96 w-96 rounded-full bg-teal-300/15 blur-3xl"
      />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 text-sm font-bold tracking-wide text-emerald-100">
            خدماتنا
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            كل ما يحتاجه مشروعك في مكان واحد
          </h2>
          <p className="mt-4 leading-7 text-white/85">
            حلول مرنة وتفاصيل مدروسة، من أول فكرة وحتى الظهور أمام عملائك.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                className="h-full rounded-[25px] bg-linear-to-br from-emerald-100/55 via-white/10 to-emerald-300/25 p-px shadow-[0_16px_42px_rgba(2,24,17,0.28)] transition-shadow duration-300 hover:shadow-[0_22px_52px_rgba(2,24,17,0.4)]"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.01 }}
              >
                <LiquidGlassSurface
                  radius={24}
                  blur={20}
                  tint="rgba(9, 72, 51, 0.62)"
                  refractionStrength={0.12}
                  className="h-full border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_32px_rgba(0,20,13,0.2)]"
                >
                  <article className="h-full p-6 sm:p-8">
                    <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-emerald-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_20px_rgba(0,20,13,0.16)] backdrop-blur-xl">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="text-xl font-bold leading-8 text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-7 text-white/85">
                      {service.description}
                    </p>
                  </article>
                </LiquidGlassSurface>
              </motion.div>
            );
          })}
        </div>

        <LiquidGlassSurface
          radius={24}
          blur={20}
          tint="rgba(5, 46, 33, 0.78)"
          refractionStrength={0.1}
          className="mt-12 flex flex-col items-center justify-between gap-6 border-white/15 px-6 py-8 text-center text-white sm:mt-16 sm:flex-row sm:px-10 sm:py-9 sm:text-right"
        >
          <div>
            <h2 className="text-2xl font-bold">لديك فكرة تريد تنفيذها؟</h2>
            <p className="mt-2 leading-7 text-white/85">
              أخبرنا بما تحتاجه، وسنساعدك في اختيار الحل المناسب.
            </p>
          </div>
          <Link
            href="/request"
            className="shrink-0 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            اطلب خدمة
          </Link>
        </LiquidGlassSurface>
      </div>
    </section>
  );
}
