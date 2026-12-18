import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "https://hkgpicroicfhlvrisroj.supabase.co";
let secretKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
try {
  const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
  secretKey = keys.default ?? Object.values(keys)[0] ?? secretKey;
} catch {
  // Older Supabase projects expose the legacy service-role key instead.
}
const admin = createClient(supabaseUrl, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const siteUrl = (Deno.env.get("SITE_URL") ?? "https://warprime-creator-profile.vercel.app").replace(/\/+$/, "");
const functionUrl = supabaseUrl + "/functions/v1/warprime-newsletter";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });
}
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]!);
}
function htmlPage(title: string, message: string, status = 200) {
  return new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    escapeHtml(title) + ' · WarPrime</title><body style="margin:0;background:#10110f;color:#f2f1e9;font:16px/1.6 Arial,sans-serif"><main style="max-width:620px;margin:12vh auto;padding:32px"><p style="color:#c4f25b;letter-spacing:3px;font-size:12px;font-weight:bold">WARPRIME</p><h1>' +
    escapeHtml(title) + '</h1><p>' + escapeHtml(message) +
    '</p><a style="display:inline-block;margin-top:18px;color:#10110f;background:#c4f25b;padding:12px 18px;text-decoration:none;font-weight:bold" href="' +
    siteUrl + '">RETURN TO WARPRIME</a></main></body></html>',
    { status, headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" } },
  );
}
async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sendEmail(args: {
  to: string; subject: string; html: string; text: string; idempotencyKey: string;
  headers?: Record<string, string>;
}) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("NEWSLETTER_FROM");
  if (!apiKey || !from) throw new Error("EMAIL_PROVIDER_NOT_CONFIGURED");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json",
      "Idempotency-Key": args.idempotencyKey,
    },
    body: JSON.stringify({
      from, to: [args.to], subject: args.subject, html: args.html, text: args.text,
      ...(args.headers ? { headers: args.headers } : {}),
    }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    console.error("Newsletter email provider error", response.status, payload?.name ?? "send_failed");
    throw new Error("EMAIL_SEND_FAILED_" + response.status);
  }
  return await response.json().catch(() => ({}));
}
function confirmationEmail(token: string) {
  const link = functionUrl + "?action=confirm&token=" + encodeURIComponent(token);
  const safeLink = escapeHtml(link);
  return {
    subject: "Confirm your WarPrime weekly email subscription",
    html: '<div style="max-width:600px;margin:auto;background:#10110f;color:#f2f1e9;padding:32px;font:16px/1.6 Arial,sans-serif"><p style="color:#c4f25b;letter-spacing:3px;font-weight:bold">WARPRIME WEEKLY</p><h1>Confirm your email</h1><p>You asked to receive WarPrime weekly stories, films, creative ideas, opportunities and promotions.</p><p>Confirm your address to activate the subscription. No weekly marketing emails are sent before confirmation.</p><p style="margin:28px 0"><a href="' + safeLink + '" style="background:#c4f25b;color:#10110f;text-decoration:none;padding:14px 20px;font-weight:bold">CONFIRM SUBSCRIPTION</a></p><p style="font-size:12px;color:#aaa">This confirmation link expires in 24 hours. If you did not request this, ignore this message.</p></div>',
    text: "Confirm your WarPrime weekly email subscription: " + link + "\n\nThis link expires in 24 hours. If you did not request this, ignore this message.",
  };
}
function weeklyEmail(contentItems: Array<{ title: string; slug: string; summary: string | null }>, unsubscribeUrl: string) {
  const items = contentItems.map((item) => {
    const link = siteUrl + "/content/" + encodeURIComponent(item.slug);
    return '<li style="margin:0 0 20px"><a href="' + escapeHtml(link) + '" style="color:#c4f25b;font-size:18px;font-weight:bold">' +
      escapeHtml(item.title) + '</a><p style="margin:6px 0;color:#c4c4bb">' +
      escapeHtml(item.summary ?? "Read the latest from WarPrime.") + '</p></li>';
  }).join("");
  const html = '<div style="max-width:640px;margin:auto;background:#10110f;color:#f2f1e9;padding:30px;font:16px/1.6 Arial,sans-serif"><p style="color:#c4f25b;letter-spacing:3px;font-weight:bold">WARPRIME WEEKLY</p><h1 style="font-size:30px;line-height:1.1">Stories, ideas and useful opportunities.</h1><p>Here is this week’s update from WarPrime.</p>' +
    (items ? '<h2 style="font-size:20px">Fresh from the network</h2><ul style="padding-left:20px">' + items + '</ul>' : '<p>There are no new published stories in this week’s digest. Explore the latest work and projects below.</p>') +
    '<hr style="border:0;border-top:1px solid #34352e;margin:26px 0"><h2 style="font-size:20px">Explore WarPrime</h2><p><a href="' + siteUrl + '/films" style="color:#c4f25b">Films and trailers</a> · <a href="' + siteUrl + '/qcreate/discover" style="color:#c4f25b">QCreate Storyboard Studio</a> · <a href="' + siteUrl + '/collaborations" style="color:#c4f25b">Collaborations</a> · <a href="' + siteUrl + '/updates" style="color:#c4f25b">All updates</a></p><p>Thank you for following WarPrime. We send this weekly email only to people who confirmed their subscription.</p><hr style="border:0;border-top:1px solid #34352e;margin:26px 0"><p style="font-size:12px;color:#aaa">You received this email because you subscribed to WarPrime Weekly. <a href="' + escapeHtml(unsubscribeUrl) + '" style="color:#c4f25b">Unsubscribe</a>.</p></div>';
  const text = [
    "WARPRIME WEEKLY", "Stories, ideas and useful opportunities.", "",
    ...contentItems.flatMap((item) => [item.title, item.summary ?? "", siteUrl + "/content/" + encodeURIComponent(item.slug), ""]),
    "Films: " + siteUrl + "/films",
    "QCreate: " + siteUrl + "/qcreate/discover",
    "Collaborations: " + siteUrl + "/collaborations",
    "All updates: " + siteUrl + "/updates",
    "", "Unsubscribe: " + unsubscribeUrl,
  ].join("\n");
  return { html, text };
}
async function handleSubscribe(body: Record<string, unknown>) {
  if (typeof body.email !== "string" || body.consent !== true) {
    return json({ ok: false, message: "Enter a valid email and agree to the weekly email subscription." }, 400);
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return json({ ok: true, message: "Please check your inbox for the confirmation email." });
  }
  const email = body.email.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, message: "Enter a valid email address." }, 400);
  }
  if (!Deno.env.get("RESEND_API_KEY") || !Deno.env.get("NEWSLETTER_FROM")) {
    return json({ ok: false, message: "Email sign-up is being prepared. Please try again shortly." }, 503);
  }

  const { data: existing, error: lookupError } = await admin
    .from("newsletter_subscribers").select("id,status,confirmation_sent_at,unsubscribe_token")
    .eq("email", email).maybeSingle();
  if (lookupError) {
    console.error("Newsletter subscriber lookup failed");
    return json({ ok: false, message: "We could not process the subscription right now." }, 500);
  }
  if (existing?.status === "active") {
    return json({ ok: true, message: "This email is already subscribed to WarPrime Weekly." });
  }
  if (existing?.confirmation_sent_at && Date.now() - new Date(existing.confirmation_sent_at).getTime() < 10 * 60 * 1000) {
    return json({ ok: true, message: "Please check your inbox for the confirmation email." });
  }

  const token = crypto.randomUUID() + crypto.randomUUID();
  const tokenHash = await sha256(token);
  const now = new Date();
  const row = {
    email, status: "pending", confirmation_token_hash: tokenHash,
    confirmation_expires_at: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
    unsubscribe_token: existing?.unsubscribe_token ?? crypto.randomUUID(),
    consented_at: now.toISOString(), consent_text_version: "warprime-weekly-v1",
    consent_source: "website", confirmed_at: null, unsubscribed_at: null,
    confirmation_sent_at: null, updated_at: now.toISOString(),
  };

  let saveError;
  if (existing?.id) {
    ({ error: saveError } = await admin.from("newsletter_subscribers").update(row).eq("id", existing.id));
  } else {
    ({ error: saveError } = await admin.from("newsletter_subscribers").insert(row));
  }
  if (saveError) {
    console.error("Newsletter subscriber save failed");
    return json({ ok: false, message: "We could not save this subscription right now." }, 500);
  }

  try {
    const mail = confirmationEmail(token);
    await sendEmail({ to: email, ...mail, idempotencyKey: "warprime-confirm-" + tokenHash });
    await admin.from("newsletter_subscribers").update({
      confirmation_sent_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }).eq("email", email);
  } catch (error) {
    console.error("Newsletter confirmation email could not be sent", String(error));
    return json({ ok: false, message: "We saved your request but could not send the confirmation email. Please try again later." }, 502);
  }
  return json({ ok: true, message: "Please check your inbox and confirm your email address to finish subscribing." });
}

async function handleConfirm(token: string) {
  if (!token || token.length > 160) return htmlPage("Link not valid", "This confirmation link is not valid. Please subscribe again.", 400);
  const tokenHash = await sha256(token);
  const { data: subscriber, error } = await admin.from("newsletter_subscribers")
    .select("id,email,status").eq("confirmation_token_hash", tokenHash)
    .eq("status", "pending").gt("confirmation_expires_at", new Date().toISOString()).maybeSingle();
  if (error || !subscriber) {
    return htmlPage("Confirmation link expired", "This link has expired or has already been used. Please subscribe again from the WarPrime website.", 400);
  }
  const { error: updateError } = await admin.from("newsletter_subscribers").update({
    status: "active", confirmed_at: new Date().toISOString(),
    confirmation_token_hash: null, confirmation_expires_at: null,
    updated_at: new Date().toISOString(),
  }).eq("id", subscriber.id).eq("status", "pending");
  if (updateError) {
    console.error("Newsletter confirmation update failed");
    return htmlPage("Could not confirm yet", "We could not finish your confirmation. Please try the link again.", 500);
  }
  try {
    await sendEmail({
      to: subscriber.email,
      subject: "You are subscribed to WarPrime Weekly",
      html: '<div style="max-width:600px;margin:auto;background:#10110f;color:#f2f1e9;padding:32px;font:16px/1.6 Arial,sans-serif"><p style="color:#c4f25b;letter-spacing:3px;font-weight:bold">WARPRIME WEEKLY</p><h1>You are on the list.</h1><p>Your email is confirmed. Look out for a weekly selection of WarPrime stories, films, creative ideas, opportunities and promotions.</p><p>You can unsubscribe from any weekly email.</p><a href="' + siteUrl + '" style="display:inline-block;margin-top:16px;background:#c4f25b;color:#10110f;text-decoration:none;padding:12px 18px;font-weight:bold">EXPLORE WARPRIME</a></div>',
      text: "Your email is confirmed for WarPrime Weekly. Explore: " + siteUrl,
      idempotencyKey: "warprime-welcome-" + subscriber.id,
    });
  } catch (error) {
    console.error("Newsletter welcome email could not be sent", String(error));
  }
  return htmlPage("Subscription confirmed", "Your email is confirmed. You are now subscribed to WarPrime Weekly.");
}


function unsubscribeConfirmationPage(id: string, token: string) {
  const actionUrl = escapeHtml(functionUrl + "?action=unsubscribe");
  const safeId = escapeHtml(id);
  const safeToken = escapeHtml(token);
  const html = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unsubscribe · WarPrime</title><body style="margin:0;background:#10110f;color:#f2f1e9;font:16px/1.6 Arial,sans-serif"><main style="max-width:620px;margin:12vh auto;padding:32px"><p style="color:#c4f25b;letter-spacing:3px;font-size:12px;font-weight:bold">WARPRIME</p><h1>Unsubscribe from weekly emails?</h1><p>Confirm below to stop WarPrime Weekly messages for this email address.</p><form method="POST" action="' + actionUrl + '"><input type="hidden" name="id" value="' + safeId + '"><input type="hidden" name="token" value="' + safeToken + '"><button style="border:0;background:#c4f25b;color:#10110f;padding:13px 18px;font-weight:bold">CONFIRM UNSUBSCRIBE</button></form><p style="margin-top:24px"><a style="color:#c4f25b" href="' + siteUrl + '">Return to WarPrime</a></p></main></body></html>';
  return new Response(html, {
    headers: { ...corsHeaders, "Content-Type": "text/html; charset=utf-8" },
  });
}

async function handleUnsubscribe(id: string, token: string) {
  if (!id || !token) return htmlPage("Unsubscribe link not valid", "This unsubscribe link is incomplete.", 400);
  const { data: subscriber, error } = await admin.from("newsletter_subscribers")
    .select("id,status,unsubscribe_token").eq("id", id).maybeSingle();
  if (error || !subscriber || subscriber.unsubscribe_token !== token) {
    return htmlPage("Unsubscribe link not valid", "This unsubscribe link is invalid. Use the link in the latest WarPrime email.", 400);
  }
  if (subscriber.status === "unsubscribed") {
    return htmlPage("Already unsubscribed", "This email address is already unsubscribed from WarPrime Weekly.");
  }
  const { error: updateError } = await admin.from("newsletter_subscribers").update({
    status: "unsubscribed", unsubscribed_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }).eq("id", id);
  if (updateError) {
    console.error("Newsletter unsubscribe update failed");
    return htmlPage("Could not unsubscribe yet", "We could not update your subscription. Please try again.", 500);
  }
  return htmlPage("You are unsubscribed", "You will not receive any more WarPrime Weekly emails at this address.");
}

async function handleWeeklySend(request: Request) {
  const cronSecret = Deno.env.get("NEWSLETTER_CRON_SECRET");
  if (!cronSecret || request.headers.get("authorization") !== "Bearer " + cronSecret) {
    return json({ ok: false, message: "Unauthorized." }, 401);
  }
  if (!Deno.env.get("RESEND_API_KEY") || !Deno.env.get("NEWSLETTER_FROM")) {
    return json({ ok: false, message: "Email provider is not configured." }, 503);
  }
  const eligibleBefore = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const { data: subscribers, error: subscriberError, count } = await admin.from("newsletter_subscribers")
    .select("id,email,unsubscribe_token", { count: "exact" })
    .eq("status", "active")
    .or("last_sent_at.is.null,last_sent_at.lt." + eligibleBefore)
    .order("created_at", { ascending: true }).limit(100);
  if (subscriberError) {
    console.error("Newsletter weekly subscriber lookup failed");
    return json({ ok: false, message: "Could not retrieve subscribers." }, 500);
  }
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const { data: recentContent, error: contentError } = await admin.from("content_items")
    .select("title,slug,summary").eq("is_published", true)
    .gte("published_at", since).order("published_at", { ascending: false }).limit(6);
  if (contentError) {
    console.error("Newsletter recent content lookup failed");
    return json({ ok: false, message: "Could not build the weekly digest." }, 500);
  }

  const campaignDate = new Date().toISOString().slice(0, 10);
  let sent = 0;
  let failed = 0;
  const recipients = subscribers ?? [];
  for (let i = 0; i < recipients.length; i += 5) {
    const batch = recipients.slice(i, i + 5);
    const results = await Promise.all(batch.map(async (subscriber) => {
      const unsubscribeUrl = functionUrl + "?action=unsubscribe&id=" +
        encodeURIComponent(subscriber.id) + "&token=" + encodeURIComponent(subscriber.unsubscribe_token);
      const mail = weeklyEmail(recentContent ?? [], unsubscribeUrl);
      try {
        await sendEmail({
          to: subscriber.email,
          subject: "WarPrime Weekly — stories, ideas and opportunities",
          ...mail,
          idempotencyKey: "warprime-weekly-" + campaignDate + "-" + subscriber.id,
          headers: {
            "List-Unsubscribe": "<" + unsubscribeUrl + ">",
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
        });
        await admin.from("newsletter_subscribers").update({
          last_sent_at: new Date().toISOString(), updated_at: new Date().toISOString(),
        }).eq("id", subscriber.id);
        return true;
      } catch (error) {
        console.error("Newsletter delivery failed", String(error));
        return false;
      }
    }));
    for (const result of results) result ? sent++ : failed++;
  }
  return json({
    ok: failed === 0, sent, failed, totalActive: count ?? recipients.length,
    remaining: Math.max(0, (count ?? recipients.length) - sent - failed),
    message: "Weekly WarPrime email run completed.",
  });
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (!secretKey) return json({ ok: false, message: "Newsletter storage is not configured." }, 500);
  const url = new URL(request.url);
  const action = url.searchParams.get("action") ?? "";

  try {
    if (request.method === "GET" && action === "health") {
      return json({
        ok: true,
        function: "warprime-newsletter",
        emailProviderConfigured: Boolean(Deno.env.get("RESEND_API_KEY") && Deno.env.get("NEWSLETTER_FROM")),
        weeklyScheduleConfigured: Boolean(Deno.env.get("NEWSLETTER_CRON_SECRET")),
      });
    }
    if (request.method === "GET" && action === "confirm") {
      return await handleConfirm(url.searchParams.get("token") ?? "");
    }
    if (request.method === "GET" && action === "unsubscribe") {
      return unsubscribeConfirmationPage(
        url.searchParams.get("id") ?? "",
        url.searchParams.get("token") ?? "",
      );
    }
    if (request.method === "POST" && action === "unsubscribe") {
      let id = url.searchParams.get("id") ?? "";
      let token = url.searchParams.get("token") ?? "";
      const raw = await request.text();
      try {
        const body = JSON.parse(raw);
        id = id || String(body.id ?? "");
        token = token || String(body.token ?? "");
      } catch {
        const form = new URLSearchParams(raw);
        id = id || form.get("id") || "";
        token = token || form.get("token") || "";
      }
      return await handleUnsubscribe(id, token);
    }
    if (request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      if (body.action === "subscribe") return await handleSubscribe(body);
      if (body.action === "weekly-send") return await handleWeeklySend(request);
    }
    return json({ ok: false, message: "Unsupported newsletter action." }, 405);
  } catch (error) {
    console.error("WarPrime newsletter function error", String(error));
    return json({ ok: false, message: "The newsletter request could not be completed." }, 500);
  }
});
