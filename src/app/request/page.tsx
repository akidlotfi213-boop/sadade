"use client";

import { useState } from "react";
import LiquidGlassSurface from "../../components/glass/LiquidGlassSurface";
import { supabase } from "../../lib/supabase";

const requestTypes = [
  "خدمات رقمية",
  "حلول للشركات",
  "طباعة كتب/مجلات/ملصقات",
  "فيديو إعلاني",
  "أخرى",
] as const;

type RequestType = (typeof requestTypes)[number];
type SubmissionStatus = {
  type: "success" | "error";
  message: string;
} | null;

export default function RequestPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requestType, setRequestType] = useState<RequestType>(requestTypes[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmissionStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setStatus({ type: "error", message: "يرجى إدخال الاسم ورقم الهاتف." });
      return;
    }

    if (supabase === null) {
      setStatus({
        type: "error",
        message:
          "إعدادات Supabase غير مكتملة. أضف NEXT_PUBLIC_SUPABASE_URL وNEXT_PUBLIC_SUPABASE_ANON_KEY إلى ملف .env.local.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const { error } = await supabase.from("requests").insert({
        full_name: trimmedName,
        phone: trimmedPhone,
        email: email.trim() || null,
        request_type: requestType,
        message: message.trim() || null,
      });

      if (error) {
        setStatus({
          type: "error",
          message: `تعذّر إرسال الطلب: ${error.message}`,
        });
        return;
      }

      setStatus({
        type: "success",
        message: "تم إرسال طلبك بنجاح، شكرًا لك.",
      });
      setName("");
      setPhone("");
      setEmail("");
      setRequestType(requestTypes[0]);
      setMessage("");
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? `تعذّر إرسال الطلب: ${error.message}`
            : "حدث خطأ غير متوقع أثناء إرسال الطلب.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClassName =
    "mt-2 w-full rounded-xl border border-white/80 bg-white/70 px-4 py-3 text-right text-slate-900 shadow-inner shadow-slate-900/5 outline-none backdrop-blur-md transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  return (
    <main
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-transparent px-4 py-12 text-slate-900 sm:py-16"
    >
      <LiquidGlassSurface
        radius={28}
        blur={20}
        tint="rgba(255, 255, 255, 0.76)"
        refractionStrength={0.14}
        className="mx-auto max-w-2xl"
      >
        <section className="p-6 sm:p-10">
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-indigo-600">
              يسعدنا العمل معك
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              أرسل طلبك
            </h1>
            <p className="mt-3 leading-7 text-slate-600">
              املأ البيانات التالية وسنتواصل معك لمناقشة التفاصيل.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="font-medium">
                الاسم <span className="text-rose-600">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={fieldClassName}
                placeholder="اكتب اسمك"
              />
            </div>

            <div>
              <label htmlFor="phone" className="font-medium">
                رقم الهاتف <span className="text-rose-600">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={fieldClassName}
                placeholder="اكتب رقم هاتفك"
              />
            </div>

            <div>
              <label htmlFor="email" className="font-medium">
                البريد الإلكتروني{" "}
                <span className="text-slate-500">(اختياري)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={fieldClassName}
                placeholder="name@example.com"
                dir="ltr"
              />
            </div>

            <div>
              <label htmlFor="requestType" className="font-medium">
                نوع الطلب
              </label>
              <select
                id="requestType"
                name="request_type"
                value={requestType}
                onChange={(event) =>
                  setRequestType(event.target.value as RequestType)
                }
                className={fieldClassName}
              >
                {requestTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="message" className="font-medium">
                الرسالة <span className="text-slate-500">(اختياري)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className={`${fieldClassName} resize-y`}
                placeholder="أخبرنا المزيد عن طلبك"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "جارٍ إرسال الطلب..." : "إرسال الطلب"}
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`rounded-xl px-4 py-3 text-sm leading-6 ${
                  status.type === "success"
                    ? "border border-emerald-200/80 bg-emerald-50/90 text-emerald-900"
                    : "border border-rose-200/80 bg-rose-50/90 text-rose-900"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </section>
      </LiquidGlassSurface>
    </main>
  );
}
