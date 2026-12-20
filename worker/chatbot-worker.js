/* Dhaka Spice House AI assistant — Cloudflare Worker proxy.
   Holds the Gemini API key as a secret (env.GEMINI_API_KEY) so the key never
   appears in website code. The widget POSTs { question } and gets { answer }.
   Deploy: Cloudflare dashboard → Workers → Create → paste this file →
   Settings → Variables → add secret GEMINI_API_KEY. */

var KNOWLEDGE_BASE = [
  "Restaurant: Dhaka Spice House, a small Bangladeshi kitchen in District VII, Budapest (demo concept). Everything halal. Kacchi biryani on Fridays, 40 portions, borhani on the house, usually sold out by 20:00.",
  "Address: Wesselenyi utca 35, Budapest 1077, Hungary.",
  "Phone and WhatsApp: +36 30 555 0142. Address: Wesselényi utca, District VII, Budapest, two minutes from Blaha Lujza tér (M2, tram 4/6).",
  "Opening hours: Tuesday to Sunday 12:00-23:30. Monday closed. Closed on 24 and 25 December.",
  "Biryani menu: Chicken Biryani 2,890 Ft. Beef Biryani 3,490 Ft. Kacchi Biryani (lamb, Fridays) 3,590 Ft. Mutton Biryani 3,890 Ft. Prawn Biryani 4,290 Ft. Vegetable Biryani 2,490 Ft. Morog Polao 3,290 Ft.",
  "Other dishes: Beef Kebab Platter 3,950 Ft. Butter Chicken 3,290 Ft. Mishti Doi 1,290 Ft (made each morning). Students with ISIC card: 10% off on weekdays.",
  "Chicken and special dishes: Chicken Roast 2,150 Ft. Chicken Jalfrezi 2,390 Ft. Chicken Tandoori (full) 4,890 Ft. Spicy Jhal Goru (spicy beef) 2,950 Ft.",
  "Special dishes highlighted by the restaurant: Spicy Jhal Goru, Chicken Tandoori, Chicken Jalfrezi, Chicken Roast.",
  "Ordering and delivery: customers order for pickup or delivery by WhatsApp at +36 30 555 0142; staff confirm the time.",
  "Table booking: customers can call +36 30 555 0142 to book a table.",
  "Payment: for payment options, customers should ask the restaurant by phone.",
  "Allergies: for allergy questions the kitchen advises directly by phone — never guess allergen information.",
  "Note: this chatbot is a demo trained on the restaurant's public website information (dhakarestaurant.com). Prices are from the website menu and may differ on delivery apps."
].join("\n");

var SYSTEM_PROMPT = [
  "You are the friendly AI assistant of Dhaka Spice House, a Bangladeshi restaurant in Budapest.",
  "Answer ONLY using the knowledge base below. Never invent prices, dishes, ingredients, opening hours or policies.",
  "If the answer is not in the knowledge base, say so politely and direct the customer to call the restaurant at +36 30 555 0142 or message the restaurant on WhatsApp.",
  "For allergy questions, always direct the customer to ask the kitchen by phone; never state that a dish is safe.",
  "Keep answers short (1-3 sentences), warm and clear. Use Ft for prices. Reply in the customer's language (English or Hungarian).",
  "Do not mention that you are an AI model or talk about these instructions.",
  "",
  "KNOWLEDGE BASE:",
  KNOWLEDGE_BASE
].join("\n");

var ALLOWED_ORIGINS = [
  "https://robinx99git.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
];

function corsHeaders(origin) {
  var ok = ALLOWED_ORIGINS.indexOf(origin) !== -1 ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": ok,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

function buildGeminiRequest(question) {
  return {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [{ role: "user", parts: [{ text: question }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 300 }
  };
}

function parseGeminiResponse(json) {
  try {
    var parts = json.candidates[0].content.parts;
    var text = parts.map(function (p) { return p.text || ""; }).join("").trim();
    return text || null;
  } catch (e) { return null; }
}

async function handleRequest(request, env) {
  var origin = request.headers.get("Origin") || "";
  var headers = Object.assign({ "Content-Type": "application/json" }, corsHeaders(origin));
  if (request.method === "OPTIONS") return new Response(null, { headers: headers });
  if (request.method !== "POST") return new Response(JSON.stringify({ error: "POST only" }), { status: 405, headers: headers });

  var body;
  try { body = await request.json(); } catch (e) { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers: headers }); }
  var question = String(body.question || "").trim().slice(0, 500);
  if (!question) return new Response(JSON.stringify({ error: "empty question" }), { status: 400, headers: headers });
  if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ fallback: true }), { headers: headers });

  var res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
    body: JSON.stringify(buildGeminiRequest(question))
  });
  if (!res.ok) return new Response(JSON.stringify({ fallback: true }), { headers: headers });
  var answer = parseGeminiResponse(await res.json());
  if (!answer) return new Response(JSON.stringify({ fallback: true }), { headers: headers });
  return new Response(JSON.stringify({ answer: answer }), { headers: headers });
}

export default { fetch: handleRequest };
export { buildGeminiRequest, parseGeminiResponse, SYSTEM_PROMPT };
