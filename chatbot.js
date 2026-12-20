/* Dhaka Spice House — AI assistant demo widget.
   Knowledge-base chatbot: answers from the restaurant's own menu, hours and
   policies. In a paid client build this same widget is connected to an LLM
   (Claude/GPT) with the restaurant's documents as its knowledge base. */
(function () {
  "use strict";

  var KB = [
    { keys: ["biryani", "chicken biryani"], reply: "Our Chicken Biryani is 3,490 Ft — layered basmati with saffron, served with raita. It is our most loved dish. Want to order it on WhatsApp?" },
    { keys: ["kebab", "platter", "beef"], reply: "The Beef Kebab Platter is 4,290 Ft — charcoal-grilled kebabs with naan and house chutneys, great for sharing." },
    { keys: ["butter chicken", "butter"], reply: "Butter Chicken is 3,790 Ft — creamy tomato curry with tandoori chicken. Mild, rich and perfect with naan." },
    { keys: ["mishti", "doi", "dessert", "desserts", "sweet", "sweets"], reply: "For dessert we have Mishti Doi at 1,290 Ft — traditional Bengali sweet yogurt, made fresh daily." },
    { keys: ["menu", "food", "dish", "eat", "price", "prices", "cost"], reply: "Here are our favourites: Chicken Biryani 3,490 Ft · Beef Kebab Platter 4,290 Ft · Butter Chicken 3,790 Ft · Mishti Doi 1,290 Ft. Ask me about any dish, or tap Order on WhatsApp to see the full menu." },
    { keys: ["open", "hours", "close", "when"], reply: "We are open every day from 11:00 to 22:00. The kitchen takes its last orders at 21:30." },
    { keys: ["where", "location", "address", "find"], reply: "You will find us in Budapest — the address and map are in the Visit section of this page. Tap Order on WhatsApp and we will send you the exact location pin." },
    { keys: ["delivery", "deliver", "takeaway", "take away", "pickup"], reply: "Yes, we do takeaway and local delivery. Order on WhatsApp and tell us your address — delivery usually takes 30–45 minutes." },
    { keys: ["book", "table", "reserve", "reservation"], reply: "You can book a table on WhatsApp — just send your name, date, time and how many guests. We confirm within a few minutes during opening hours." },
    { keys: ["vegetarian", "vegan", "halal", "spicy", "allergy", "gluten"], reply: "We have vegetarian options, and most dishes can be made mild or extra spicy — just tell us when you order. For allergies, message us on WhatsApp and the kitchen will advise you directly." },
    { keys: ["hello", "hi", "hey", "salam"], reply: "Hello and welcome to Dhaka Spice House! Ask me about our menu, prices, opening hours, delivery or booking a table." },
    { keys: ["thank", "thanks"], reply: "You are very welcome! We hope to see you soon at Dhaka Spice House." },
    { keys: ["order", "buy"], reply: "Ordering is easy: tap the green WhatsApp button on this page, tell us what you would like, and we will confirm your order right away." },
    { keys: ["pay", "payment", "card", "cash", "szep"], reply: "We accept cash and bank cards, and SZÉP card too. For delivery orders you can pay by card or cash when your food arrives." },
    { keys: ["where can i park", "park", "parking", "car"], reply: "There is street parking near the restaurant, and we are a short walk from the nearest tram stop. Tap Order on WhatsApp and we will send you the exact location pin." },
    { keys: ["wifi", "wi-fi", "internet"], reply: "Yes, we have free Wi-Fi for guests — just ask our team for the password when you arrive." },
    { keys: ["catering", "party", "group", "event", "birthday"], reply: "Yes, we cater for parties and events! Send us your date and guest count on WhatsApp and we will prepare a menu offer for you." },
    { keys: ["kids menu", "kid", "kids", "child", "children", "family"], reply: "Families are very welcome — we can make any dish mild for children, and the Beef Kebab Platter is great for sharing." }
  ];
  var FALLBACK = "Good question! I can help with our menu, prices, opening hours, delivery and table booking. For anything else, tap Order on WhatsApp and our team will answer you personally.";

  function answer(text) {
    var t = " " + String(text || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/ +/g, " ") + " ";
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var score = 0;
      for (var k = 0; k < KB[i].keys.length; k++) {
        if (t.indexOf(" " + KB[i].keys[k] + " ") !== -1) score += KB[i].keys[k].length;
      }
      if (score > bestScore) { bestScore = score; best = KB[i]; }
    }
    return best ? best.reply : FALLBACK;
  }

  if (typeof module !== "undefined" && module.exports) { module.exports = { answer: answer, KB: KB }; return; }

  var css = ""
    + ".dsh-chat-btn{position:fixed;right:18px;bottom:86px;z-index:9998;background:#b34700;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:600 15px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}"
    + ".dsh-chat{position:fixed;right:18px;bottom:140px;z-index:9999;width:min(340px,calc(100vw - 36px));background:#fffaf3;color:#2a1a0d;border-radius:16px;box-shadow:0 16px 48px rgba(0,0,0,.4);display:none;flex-direction:column;overflow:hidden;font-family:system-ui}"
    + ".dsh-chat.open{display:flex}"
    + ".dsh-head{background:#b34700;color:#fff;padding:12px 14px;font-weight:700}"
    + ".dsh-head small{display:block;font-weight:400;opacity:.85}"
    + ".dsh-msgs{padding:12px;display:flex;flex-direction:column;gap:8px;max-height:300px;overflow:auto}"
    + ".dsh-m{max-width:85%;padding:8px 11px;border-radius:12px;font-size:14px;line-height:1.45}"
    + ".dsh-bot{background:#f3e3cf;align-self:flex-start}"
    + ".dsh-me{background:#b34700;color:#fff;align-self:flex-end}"
    + ".dsh-row{display:flex;gap:6px;padding:10px;border-top:1px solid #ead9c3}"
    + ".dsh-row input{flex:1;border:1px solid #d9c3a5;border-radius:999px;padding:9px 12px;font-size:14px}"
    + ".dsh-row button{background:#b34700;color:#fff;border:0;border-radius:999px;padding:9px 14px;font-weight:600;cursor:pointer}"
    + ".dsh-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}"
    + ".dsh-chips button{border:1px solid #d9c3a5;background:#fff;border-radius:999px;padding:5px 10px;font-size:12.5px;cursor:pointer}";
  var style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.className = "dsh-chat-btn"; btn.textContent = "🤖 Ask our AI assistant";
  var box = document.createElement("div");
  box.className = "dsh-chat";
  box.innerHTML = '<div class="dsh-head">Dhaka Spice House assistant<small>Ask about menu, hours, delivery, booking</small></div>'
    + '<div class="dsh-msgs"></div>'
    + '<div class="dsh-chips"></div>'
    + '<div class="dsh-row"><input type="text" placeholder="Type your question…" aria-label="Chat message"><button type="button">Send</button></div>';
  document.body.appendChild(btn); document.body.appendChild(box);

  var msgs = box.querySelector(".dsh-msgs");
  var input = box.querySelector("input");
  var chips = box.querySelector(".dsh-chips");

  function add(text, mine) {
    var d = document.createElement("div");
    d.className = "dsh-m " + (mine ? "dsh-me" : "dsh-bot");
    d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }
  /* Gemini proxy (Cloudflare Worker). Empty = local knowledge-base mode.
     After deploying worker/chatbot-worker.js, paste the worker URL here. */
  var PROXY_URL = "https://dhaka-spice-chatbot.robin6mia.workers.dev/";

  function ask(text) {
    if (!text.trim()) return;
    add(text, true);
    if (!PROXY_URL) { setTimeout(function () { add(answer(text), false); }, 350); return; }
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; add(answer(text), false); } }, 9000);
    fetch(PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text })
    }).then(function (r) { return r.json(); }).then(function (data) {
      if (done) return; done = true; clearTimeout(timer);
      add(data && data.answer ? data.answer : answer(text), false);
    }).catch(function () {
      if (done) return; done = true; clearTimeout(timer);
      add(answer(text), false);
    });
  }
  ["See the menu", "Opening hours", "Book a table", "Delivery?"].forEach(function (label) {
    var c = document.createElement("button"); c.type = "button"; c.textContent = label;
    c.addEventListener("click", function () { ask(label); });
    chips.appendChild(c);
  });
  box.querySelector(".dsh-row button").addEventListener("click", function () { ask(input.value); input.value = ""; input.focus(); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { ask(input.value); input.value = ""; } });
  btn.addEventListener("click", function () {
    box.classList.toggle("open");
    if (box.classList.contains("open") && !msgs.children.length) add(answer("hello"), false);
  });
})();
