// Reçoit les événements Stripe et enregistre les achats payés.
// Déploiement : supabase functions deploy stripe-webhook --no-verify-jwt
// Stripe > Développeurs > Webhooks : URL https://<projet>.supabase.co/functions/v1/stripe-webhook, événement checkout.session.completed
import { createClient } from "npm:@supabase/supabase-js@2";
import { priceOf } from "../_shared/catalog.ts";

const enc = new TextEncoder();
async function hmacHex(secret: string, msg: string) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEq(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function verify(body: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(",").map((x) => x.split("=") as [string, string]));
  const t = parts["t"];
  const v1s = header.split(",").filter((x) => x.startsWith("v1=")).map((x) => x.slice(3));
  if (!t || !v1s.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false; // 5 min de tolérance
  const exp = await hmacHex(secret, `${t}.${body}`);
  return v1s.some((v) => safeEq(v, exp));
}

Deno.serve(async (req) => {
  const secret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  if (!secret) return new Response("non configuré", { status: 503 });
  const body = await req.text();
  if (!(await verify(body, req.headers.get("Stripe-Signature") ?? "", secret))) return new Response("signature", { status: 400 });

  const ev = JSON.parse(body);
  if (ev.type !== "checkout.session.completed" && ev.type !== "checkout.session.async_payment_succeeded") return new Response("ignoré");
  const s = ev.data.object;
  if (s.payment_status !== "paid") return new Response("pas encore payé");
  const uid = s.metadata?.user_id, item = s.metadata?.item, p = priceOf(item ?? "");
  if (!uid || !p) return new Response("métadonnées", { status: 400 });
  if (s.amount_total !== p.cents || (s.currency ?? "").toLowerCase() !== "chf") return new Response("montant", { status: 400 });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { error } = await admin.from("purchases").upsert(
    { session_id: s.id, user_id: uid, item, amount: s.amount_total, currency: "chf" },
    { onConflict: "session_id", ignoreDuplicates: true },
  );
  if (error) { console.error(error); return new Response("db", { status: 500 }); }
  return new Response("ok");
});
