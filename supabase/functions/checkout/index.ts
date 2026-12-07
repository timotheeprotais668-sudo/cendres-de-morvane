// Crée une session Stripe Checkout pour un article de la boutique.
// Déploiement : supabase functions deploy checkout
import { createClient } from "npm:@supabase/supabase-js@2";
import { priceOf, CATALOG } from "../_shared/catalog.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const key = Deno.env.get("STRIPE_SECRET_KEY");
  if (!key) return json({ error: "paiement non configuré" }, 503);

  const auth = req.headers.get("Authorization") ?? "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: auth } },
  });
  const { data: u, error: ue } = await sb.auth.getUser();
  if (ue || !u?.user) return json({ error: "connexion requise" }, 401);
  const uid = u.user.id;

  let item = "";
  try { item = String((await req.json()).item || ""); } catch { /* corps vide */ }
  const p = priceOf(item);
  if (!p) return json({ error: "article inconnu" }, 400);

  if (CATALOG[item]?.once) {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { count } = await admin.from("purchases").select("id", { count: "exact", head: true }).eq("user_id", uid).eq("item", item);
    if ((count ?? 0) > 0) return json({ error: "déjà acheté" }, 409);
  }

  const origin = req.headers.get("Origin") ?? "";
  const site = /^https:\/\/|^http:\/\/localhost/.test(origin) ? origin : (Deno.env.get("SITE_URL") ?? "");
  if (!site) return json({ error: "origine inconnue" }, 400);

  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("success_url", `${site}/?paid={CHECKOUT_SESSION_ID}`);
  f.set("cancel_url", `${site}/?paid=0`);
  f.set("client_reference_id", uid);
  f.set("metadata[user_id]", uid);
  f.set("metadata[item]", item);
  f.set("payment_intent_data[metadata][user_id]", uid);
  f.set("payment_intent_data[metadata][item]", item);
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", "chf");
  f.set("line_items[0][price_data][unit_amount]", String(p.cents));
  f.set("line_items[0][price_data][product_data][name]", `Les Cendres de Morvane · ${p.name}`);
  f.set("line_items[0][price_data][product_data][tax_code]", "txcd_10201000"); // jeu vidéo, droits permanents (exigé par Managed Payments)
  f.set("locale", "fr");

  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f,
  });
  const s = await r.json();
  if (!r.ok) { console.error("stripe", s); return json({ error: "Stripe a refusé la session" }, 502); }
  return json({ url: s.url });
});
