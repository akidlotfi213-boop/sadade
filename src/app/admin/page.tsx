"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import Link from "next/link";
import LiquidGlassSurface from "../../components/glass/LiquidGlassSurface";
import { supabase } from "../../lib/supabase";

const requestStatuses = ["جديد", "قيد المعالجة", "منجز"] as const;
type RequestStatus = (typeof requestStatuses)[number];
type RequestRecord = {
  id: string | number;
  full_name: string;
  phone: string;
  email: string | null;
  request_type: string;
  created_at: string;
  status: string;
};
type StatusFilter = RequestStatus | "الكل";

function isRequestStatus(value: string): value is RequestStatus {
  return value === "جديد" || value === "قيد المعالجة" || value === "منجز";
}

function getErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  return "حدث خطأ غير متوقع.";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ar-DZ", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Algiers",
  }).format(new Date(value));
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(supabase !== null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [requests, setRequests] = useState<RequestRecord[]>([]);
  const [filter, setFilter] = useState<StatusFilter>("الكل");
  const [isLoadingRequests, setIsLoadingRequests] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [requestsError, setRequestsError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setIsCheckingSession(false);
      setLoginError("");
      setRequestsError("");
      setNotice("");
      if (!nextSession) setRequests([]);
    });

    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setLoginError(error.message);
        setSession(data.session);
        setIsCheckingSession(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setLoginError(getErrorMessage(error));
        setIsCheckingSession(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client || !session) return;

    let active = true;

    async function loadRequests() {
      if (!client) return;

      setIsLoadingRequests(true);
      setRequestsError("");

      try {
        const { data, error } = await client
          .from("requests")
          .select(
            "id, full_name, phone, email, request_type, created_at, status",
          )
          .order("created_at", { ascending: false });

        if (error) throw error;
        if (active) setRequests((data ?? []) as RequestRecord[]);
      } catch (error) {
        if (active) setRequestsError(getErrorMessage(error));
      } finally {
        if (active) setIsLoadingRequests(false);
      }
    }

    void loadRequests();

    return () => {
      active = false;
    };
  }, [session]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    if (!supabase) {
      setLoginError("إعدادات Supabase غير مكتملة.");
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setLoginError(error.message);
        return;
      }

      setPassword("");
    } catch (error) {
      setLoginError(getErrorMessage(error));
    }
  }

  async function handleSignOut() {
    if (!supabase) return;

    try {
      const { error } = await supabase.auth.signOut();
      if (error) setRequestsError(error.message);
    } catch (error) {
      setRequestsError(getErrorMessage(error));
    }
  }

  async function handleStatusChange(
    requestId: RequestRecord["id"],
    nextStatus: RequestStatus,
  ) {
    if (!supabase) return;

    setIsUpdatingStatus(true);
    setRequestsError("");
    setNotice("");

    try {
      const { error } = await supabase
        .from("requests")
        .update({ status: nextStatus })
        .eq("id", requestId);

      if (error) throw error;

      setRequests((current) =>
        current.map((request) =>
          request.id === requestId
            ? { ...request, status: nextStatus }
            : request,
        ),
      );
      setNotice("تم تحديث حالة الطلب.");
    } catch (error) {
      setRequestsError(getErrorMessage(error));
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  const visibleRequests = requests.filter(
    (request) => filter === "الكل" || request.status === filter,
  );

  return (
    <main
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-transparent px-4 py-10 text-slate-900 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-indigo-700">
              Sadade · الإدارة
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              لوحة الإدارة
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-white/80 bg-white/70 px-5 py-2.5 font-semibold text-slate-800 backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
            >
              الرئيسية
            </Link>
            {session && (
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-full bg-slate-900 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                تسجيل الخروج
              </button>
            )}
          </div>
        </header>

        {supabase === null ? (
          <LiquidGlassSurface
            radius={24}
            tint="rgba(255, 251, 235, 0.9)"
            className="p-6 text-amber-950"
          >
            <section>
              إعدادات Supabase غير مكتملة. تحقق من متغيرات البيئة المطلوبة.
            </section>
          </LiquidGlassSurface>
        ) : isCheckingSession ? (
          <LiquidGlassSurface
            radius={20}
            tint="rgba(255, 255, 255, 0.72)"
            className="p-6 text-slate-700"
          >
            <p role="status">جارٍ التحقق من الجلسة...</p>
          </LiquidGlassSurface>
        ) : session === null ? (
          <LiquidGlassSurface
            radius={28}
            blur={20}
            tint="rgba(255, 255, 255, 0.76)"
            className="mx-auto max-w-md"
          >
            <section className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-950">تسجيل الدخول</h2>
            <p className="mt-2 leading-7 text-slate-700">
              أدخل بيانات حساب الإدارة للوصول إلى الطلبات.
            </p>

            <form onSubmit={handleSignIn} className="mt-6 space-y-5">
              <div>
                <label htmlFor="admin-email" className="font-medium">
                  البريد الإلكتروني
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/80 bg-white/70 px-4 py-3 text-left text-slate-950 shadow-inner shadow-slate-900/5 outline-none backdrop-blur-md focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                  dir="ltr"
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="font-medium">
                  كلمة المرور
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/80 bg-white/70 px-4 py-3 text-left text-slate-950 shadow-inner shadow-slate-900/5 outline-none backdrop-blur-md focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                  dir="ltr"
                />
              </div>

              {loginError && (
                <p
                  role="alert"
                  className="rounded-xl bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-900"
                >
                  تعذّر تسجيل الدخول: {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
              >
                دخول
              </button>
            </form>
            </section>
          </LiquidGlassSurface>
        ) : (
          <LiquidGlassSurface
            radius={28}
            blur={20}
            tint="rgba(255, 255, 255, 0.74)"
            refractionStrength={0.14}
            className="p-5 sm:p-8"
          >
            <section>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">
                  طلبات الخدمات
                </h2>
                <p className="mt-2 text-sm text-slate-700">
                  عدد الطلبات: {requests.length}
                </p>
              </div>
              <LiquidGlassSurface
                radius={18}
                blur={14}
                tint="rgba(255, 255, 255, 0.68)"
                className="flex items-center gap-3 p-2.5"
              >
                <label htmlFor="status-filter" className="font-medium">
                  تصفية الحالة
                </label>
                <select
                  id="status-filter"
                  value={filter}
                  onChange={(event) => {
                    const value = event.target.value;
                    setFilter(
                      value === "الكل" || isRequestStatus(value)
                        ? value
                        : "الكل",
                    );
                  }}
                  className="rounded-xl border border-white/80 bg-white/75 px-3 py-2.5 text-slate-900 backdrop-blur-md outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                >
                  <option value="الكل">الكل</option>
                  {requestStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </LiquidGlassSurface>
            </div>

            {requestsError && (
              <p
                role="alert"
                className="mb-5 rounded-xl border border-rose-200/80 bg-rose-50/90 px-4 py-3 text-sm leading-6 text-rose-900"
              >
                {requestsError}
              </p>
            )}
            {notice && (
              <p
                role="status"
                className="mb-5 rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-4 py-3 text-sm leading-6 text-emerald-900"
              >
                {notice}
              </p>
            )}

            {isLoadingRequests ? (
              <p role="status" className="py-8 text-center text-slate-700">
                جارٍ تحميل الطلبات...
              </p>
            ) : visibleRequests.length === 0 ? (
              <p className="rounded-2xl bg-white/55 px-4 py-8 text-center text-slate-700">
                لا توجد طلبات لهذه الحالة.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] border-collapse text-right text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-700">
                      <th scope="col" className="px-3 py-4 font-semibold">
                        الاسم
                      </th>
                      <th scope="col" className="px-3 py-4 font-semibold">
                        الهاتف
                      </th>
                      <th scope="col" className="px-3 py-4 font-semibold">
                        البريد
                      </th>
                      <th scope="col" className="px-3 py-4 font-semibold">
                        نوع الطلب
                      </th>
                      <th scope="col" className="px-3 py-4 font-semibold">
                        التاريخ
                      </th>
                      <th scope="col" className="px-3 py-4 font-semibold">
                        الحالة
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRequests.map((request) => (
                      <tr
                        key={request.id}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="px-3 py-4 font-medium text-slate-950">
                          {request.full_name}
                        </td>
                        <td className="px-3 py-4 text-slate-800" dir="ltr">
                          {request.phone}
                        </td>
                        <td className="px-3 py-4 text-slate-800" dir="ltr">
                          {request.email || "—"}
                        </td>
                        <td className="px-3 py-4 text-slate-800">
                          {request.request_type}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-slate-800">
                          {formatDate(request.created_at)}
                        </td>
                        <td className="px-3 py-4">
                          <select
                            aria-label={`حالة الطلب: ${request.full_name}`}
                            value={request.status}
                            disabled={isUpdatingStatus}
                            onChange={(event) => {
                              const value = event.target.value;
                              if (isRequestStatus(value)) {
                                void handleStatusChange(request.id, value);
                              }
                            }}
                            className="rounded-lg border border-white/80 bg-white/75 px-3 py-2 text-slate-900 backdrop-blur-md outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 disabled:opacity-60"
                          >
                            {!isRequestStatus(request.status) && (
                              <option value={request.status} disabled>
                                {request.status || "حالة غير محددة"}
                              </option>
                            )}
                            {requestStatuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            </section>
          </LiquidGlassSurface>
        )}
      </div>
    </main>
  );
}
