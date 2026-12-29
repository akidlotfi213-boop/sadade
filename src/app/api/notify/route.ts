import { timingSafeEqual } from "node:crypto";
import { metric } from "@vercel/functions";
import { createClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";

type PendingRequest = {
  id: string;
  full_name: string;
  phone: string;
  request_type: string;
  created_at: string;
};

const sender = "fennecdzayzer@gmail.com";

function isAuthorized(request: Request, secret: string) {
  const expected = Buffer.from(`Bearer ${secret}`);
  const provided = Buffer.from(request.headers.get("authorization") ?? "");

  return (
    expected.length === provided.length && timingSafeEqual(expected, provided)
  );
}

function formatRequestDate(value: string) {
  return new Intl.DateTimeFormat("ar-DZ", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Algiers",
  }).format(new Date(value));
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: Request) {
  const startedAt = performance.now();
  let outcome = "error";

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const cronSecret = process.env.CRON_SECRET;

    if (!supabaseUrl || !serviceRoleKey || !cronSecret) {
      outcome = "misconfigured";
      return jsonResponse(
        { error: "Notification service is not configured." },
        503,
      );
    }

    if (!isAuthorized(request, cronSecret)) {
      outcome = "unauthorized";
      return jsonResponse({ error: "Unauthorized." }, 401);
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data, error: selectError } = await supabase
      .from("requests")
      .select("id, full_name, phone, request_type, created_at")
      .eq("notified", false)
      .order("created_at", { ascending: true });

    if (selectError) {
      outcome = "database_error";
      console.error("notify: failed to load pending requests", selectError);
      return jsonResponse(
        { error: "Could not load pending requests." },
        500,
      );
    }

    const requests = data as PendingRequest[];

    if (requests.length === 0) {
      outcome = "no_pending";
      return jsonResponse({ sent: false, count: 0 });
    }

    const smtpKey = process.env.BREVO_SMTP_KEY;
    if (!smtpKey) {
      outcome = "misconfigured";
      return jsonResponse(
        { error: "Notification service is not configured." },
        503,
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false,
      auth: {
        user: sender,
        pass: smtpKey,
      },
    });

    const summary = requests
      .map((item, index) =>
        [
          `${index + 1}. ${item.full_name}`,
          `الهاتف: ${item.phone}`,
          `نوع الطلب: ${item.request_type}`,
          `التاريخ: ${formatRequestDate(item.created_at)}`,
        ].join("\n"),
      )
      .join("\n\n");

    try {
      await transporter.sendMail({
        from: sender,
        to: sender,
        subject: `ملخص الطلبات الجديدة (${requests.length})`,
        text: summary,
      });
    } catch (error) {
      outcome = "email_error";
      console.error("notify: failed to send the request summary", error);
      return jsonResponse({ error: "Could not send the email summary." }, 502);
    }

    const requestIds = requests.map((item) => item.id);
    const { error: updateError } = await supabase
      .from("requests")
      .update({ notified: true })
      .in("id", requestIds);

    if (updateError) {
      outcome = "update_error";
      console.error("notify: email sent but requests were not marked", updateError);
      return jsonResponse(
        { error: "Email sent, but requests could not be marked as notified." },
        500,
      );
    }

    outcome = "success";
    return jsonResponse({ sent: true, count: requests.length });
  } catch (error) {
    console.error("notify: unexpected notification failure", error);
    return jsonResponse({ error: "Could not process request notifications." }, 500);
  } finally {
    metric("requests.notify.runs", 1, { outcome });
    metric("requests.notify.duration_ms", performance.now() - startedAt);
  }
}
