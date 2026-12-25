/* Dhaka Restaurant v2 — AI assistant widget, ported from the root demo.
   Gemini answers via the Cloudflare Worker proxy (key stays in the Worker
   secret); local knowledge-base answers are the fallback if it is offline. */
(function () {
  "use strict";

  var KB = [
    { keys: ["biryani", "chicken biryani"], reply: "Our Chicken Biryani is 2,890 Ft. We also have Beef Biryani 3,490 Ft, Kacchi Biryani 3,590 Ft, Mutton Biryani 3,890 Ft and Prawn Biryani 4,290 Ft." },
    { keys: ["kacchi"], reply: "Kacchi Biryani is 3,590 Ft — slow-cooked marinated mutton layered with fragrant basmati rice, potato and aromatic spices." },
    { keys: ["lamb", "chops"], reply: "Grilled Lamb Chops are 3,590 Ft — chargrilled spiced lamb with roasted potatoes, greens, cherry tomatoes and herb sauce." },
    { keys: ["morog", "polao"], reply: "Morog Polao is 3,290 Ft." },
    { keys: ["kebab", "seekh"], reply: "The Seekh Kebab Rice Plate is 2,890 Ft — two flame-seared spiced kebabs with toasted red pilaf rice and cherry tomatoes." },
    { keys: ["butter chicken"], reply: "Butter Chicken & Rice is 3,190 Ft — tomato, butter and cream, mild." },
    { keys: ["samosa", "samosas"], reply: "Crispy Samosas are 1,190 Ft, served warm with green mint and red chutneys." },
    { keys: ["bhuna", "vegetable", "vegetarian", "vegan"], reply: "Vegetable Tomato Bhuna is 2,490 Ft — slow-simmered tomato, potato and garden vegetables. Crispy Samosas (1,190 Ft) are vegetarian too. For allergies, please call the kitchen at +36 30 456 3433 so they can advise you directly." },
    { keys: ["firni", "dessert", "sweet"], reply: "Shahi Firni is 1,290 Ft — chilled traditional Bengali rice pudding with cardamom and saffron notes." },
    { keys: ["jhal", "goru", "beef"], reply: "Spicy Jhal Goru is 2,950 Ft, and Beef Biryani is 3,490 Ft." },
    { keys: ["menu", "food", "dish", "eat", "price", "prices", "cost"], reply: "Popular dishes: Chicken Biryani 2,890 Ft · Kacchi Biryani 3,590 Ft · Grilled Lamb Chops 3,590 Ft · Butter Chicken & Rice 3,190 Ft · Crispy Samosas 1,190 Ft. Ask me about any dish!" },
    { keys: ["open", "hours", "close", "when"], reply: "We are open Tuesday to Sunday, 12:00 to 23:30. Monday we are closed." },
    { keys: ["where", "location", "address", "find"], reply: "You will find us at Wesselényi utca 35, District VII, Budapest — two minutes from Blaha Lujza tér. Call us at +36 30 456 3433 if you need directions." },
    { keys: ["delivery", "deliver", "takeaway", "take away", "pickup", "wolt", "foodora"], reply: "For delivery or pickup, call us at +36 30 456 3433 and we will confirm the time. Pickup is from Wesselényi utca 35 in District VII." },
    { keys: ["book", "table", "reserve", "reservation"], reply: "To book a table, please call us at +36 30 456 3433, or use the Reserve a table form on this page." },
    { keys: ["halal"], reply: "Yes — our food is 100% halal." },
    { keys: ["spicy", "allergy", "gluten"], reply: "Dishes range from mild to classic Dhaka heat, and several can be made milder. For allergies, please call the kitchen at +36 30 456 3433 so they can advise you directly." },
    { keys: ["hello", "hi", "hey", "salam"], reply: "Hello and welcome to Dhaka Restaurant! Ask me about our menu, prices, opening hours or delivery." },
    { keys: ["thank", "thanks"], reply: "You are very welcome! We hope to see you soon at Dhaka Restaurant." },
    { keys: ["order", "buy"], reply: "Call us at +36 30 456 3433 and we will confirm your order and the time." },
    { keys: ["phone", "call", "contact", "email"], reply: "You can reach us at +36 30 456 3433 or info@dhakarestaurant.com." }
  ];
  var FALLBACK = "Good question! I can help with our menu, prices, opening hours and delivery. For anything else, call us at +36 30 456 3433 and our team will answer you personally.";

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
    + ".dsh-chat-btn{position:fixed;right:18px;bottom:18px;z-index:9998;background:#D92E3C;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:600 15px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}"
    + ".dsh-chat{position:fixed;right:18px;bottom:72px;z-index:9999;width:min(340px,calc(100vw - 36px));background:#F7F5F2;color:#2a1a0d;border-radius:16px;box-shadow:0 16px 48px rgba(0,0,0,.4);display:none;flex-direction:column;overflow:hidden;font-family:system-ui}"
    + ".dsh-chat.open{display:flex}"
    + ".dsh-head{background:#D92E3C;color:#fff;padding:12px 14px;font-weight:700}"
    + ".dsh-head small{display:block;font-weight:400;opacity:.85}"
    + ".dsh-msgs{padding:12px;display:flex;flex-direction:column;gap:8px;max-height:300px;overflow:auto}"
    + ".dsh-m{max-width:85%;padding:8px 11px;border-radius:12px;font-size:14px;line-height:1.45}"
    + ".dsh-bot{background:#FCEAED;align-self:flex-start}"
    + ".dsh-me{background:#D92E3C;color:#fff;align-self:flex-end}"
    + ".dsh-row{display:flex;gap:6px;padding:10px;border-top:1px solid #E2DED7}"
    + ".dsh-row input{flex:1;border:1px solid #CCC6BC;border-radius:999px;padding:9px 12px;font-size:14px}"
    + ".dsh-row button{background:#D92E3C;color:#fff;border:0;border-radius:999px;padding:9px 14px;font-weight:600;cursor:pointer}"
    + ".dsh-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px}"
    + ".dsh-chips button{border:1px solid #CCC6BC;background:#fff;border-radius:999px;padding:5px 10px;font-size:12.5px;cursor:pointer}";
  var style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.className = "dsh-chat-btn"; btn.textContent = "Ask about the menu";
  var box = document.createElement("div");
  box.className = "dsh-chat";
  box.innerHTML = '<div class="dsh-head">Dhaka Restaurant assistant<small>Menu, prices, hours, booking — demo assistant</small></div>'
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
      body: JSON.stringify({ question: text, context: "v2" })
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
