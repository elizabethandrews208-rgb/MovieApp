 (function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var uid = 0;

  // ---------- Avatars (inline SVG, no image files) ----------
  var PAL = [["#6c5ce7", "#a29bfe"], ["#ff6fb5", "#ff9a5c"], ["#00b894", "#55efc4"], ["#0984e3", "#74b9ff"], ["#e17055", "#fdcb6e"], ["#fd79a8", "#e84393"], ["#00cec9", "#81ecec"], ["#a55eea", "#fd9644"]];
  var SKIN = ["#ffd9b8", "#f2c094", "#d9a074", "#a8704a", "#7a4a2d"], HAIR = ["#2d1b0e", "#4a2c17", "#c47a2c", "#1b1b2f", "#8a3b2a", "#e8c15a"];
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function avatar(seed) {
    var h = hash(seed), p = PAL[h % PAL.length], hair = HAIR[(h >>> 3) % HAIR.length], skin = SKIN[(h >>> 5) % SKIN.length], st = (h >>> 2) % 3, id = "av" + (++uid), back = "", front;
    if (st === 2) back = '<ellipse cx="32" cy="32" rx="17" ry="20" fill="' + hair + '"/>';
    front = st === 1 ? '<circle cx="32" cy="12" r="6" fill="' + hair + '"/><path d="M19 28a13 13 0 0 1 26 0c-6-6-20-6-26 0z" fill="' + hair + '"/>'
      : '<path d="M18 29a14 14 0 0 1 28 0c-4-8-24-8-28 0z" fill="' + hair + '"/>';
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/></linearGradient></defs>' +
      '<circle cx="32" cy="32" r="32" fill="url(#' + id + ')"/>' + back + '<path d="M9 64c0-14 10-21 23-21s23 7 23 21z" fill="#fff" opacity=".9"/><circle cx="32" cy="29" r="13" fill="' + skin + '"/>' + front +
      '<circle cx="27" cy="30" r="1.8" fill="#2b1a10"/><circle cx="37" cy="30" r="1.8" fill="#2b1a10"/><path d="M27 35q5 4 10 0" stroke="#2b1a10" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
  }
  function robotAvatar() {
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#6c5ce7"/><path d="M32 12v-5" stroke="#ffe066" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="6" r="3.5" fill="#ffe066"/>' +
      '<rect x="14" y="14" width="36" height="32" rx="10" fill="#fff"/><circle cx="25" cy="29" r="5" fill="#00cec9"/><circle cx="39" cy="29" r="5" fill="#00cec9"/><path d="M25 39h14" stroke="#6c5ce7" stroke-width="3" stroke-linecap="round"/><rect x="22" y="48" width="20" height="10" rx="4" fill="#fff" opacity=".85"/></svg>';
  }
  function groupAvatar() {
    var a = "ga" + (++uid);
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="' + a + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00b894"/><stop offset="1" stop-color="#0984e3"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#' + a + ')"/>' +
      '<g fill="#fff"><circle cx="20" cy="26" r="8"/><circle cx="44" cy="26" r="8"/><circle cx="32" cy="22" r="9"/><path d="M6 54c0-9 6-14 14-14M58 54c0-9-6-14-14-14M14 58c0-12 8-18 18-18s18 6 18 18z"/></g></svg>';
  }
  function globeAvatar() {
    var a = "go" + (++uid);
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="' + a + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6fb5"/><stop offset="1" stop-color="#6c5ce7"/></linearGradient></defs><circle cx="32" cy="32" r="32" fill="url(#' + a + ')"/>' +
      '<g fill="none" stroke="#fff" stroke-width="3"><circle cx="32" cy="32" r="16"/><ellipse cx="32" cy="32" rx="7" ry="16"/><path d="M16 32h32M19 22h26M19 42h26"/></g></svg>';
  }

  // ---------- Contacts and reply rules ----------
  var COMMON = {
    greet: ["Hey there! 👋", "Hi! Great to hear from you.", "Hello! How’s your day going?"],
    thanks: ["Anytime! 😊", "You’re welcome!", "No problem at all."],
    how: ["Doing great, thanks for asking! You?", "All good here ☀️ How about you?"],
    bye: ["Talk soon! 👋", "Bye for now, take care!"],
    photo: ["Wow, that’s a great photo! 😍", "Love it! Where was this?", "Nice shot 📸"],
    q: ["Good question! Honestly? Go for it.", "Hmm, I’d say yes 😄", "That depends. What does your gut say?"]
  };
  var CONTACTS = [
    { id: "room", name: "Live Room", kind: "room", status: "Live · syncs across your open tabs", av: globeAvatar,
      intro: "Welcome to the Live Room! Open this page in another tab and say hi. Messages appear in both tabs instantly." },
    { id: "ava", name: "Ava Moreno", kind: "bot", status: "Online", av: function () { return avatar("Ava Moreno"); },
      intro: "Hey! I’m Ava 👋 I just finished a new colour palette. Want to see it?",
      rules: [{ re: /colou?r|palette|design|logo|brand/i, r: ["Teal and violet are my current obsession 💜", "Keep it to three colours, then let the typography do the talking.", "A soft gradient with lots of white space always looks premium."] }],
      other: ["Ooh, tell me more!", "Love that. What happens next?", "Haha, that made my day 😄", "Totally. Want to hop on a quick call later?"],
      ping: ["Quick question: rounded or sharp corners? 🎨", "Just sent you the mockups!"] },
    { id: "kofi", name: "Kofi Mensah", kind: "bot", status: "Online", av: function () { return avatar("Kofi Mensah"); },
      intro: "Yo! Kofi here. Shipping a release today, send coffee ☕",
      rules: [{ re: /code|bug|js|css|html|dev|deploy/i, r: ["It works on my machine 😎", "Have you tried turning it off and on again?", "99 little bugs in the code… take one down, patch it around… 127 bugs in the code."] },
              { re: /coffee|tea|lunch|food/i, r: ["Coffee is basically a debugging tool.", "Yes please, double espresso!"] }],
      other: ["Haha fair.", "Let me check the logs and get back to you.", "Nice, I’m on it.", "Say less. 🚀"],
      ping: ["PR is up when you have a minute 👀", "Build is green! 🎉"] },
    { id: "hikers", name: "Weekend Hikers", kind: "group", members: ["Lena", "Ravi", "Tomas"], status: "Lena, Ravi, Tomas, you", av: groupAvatar,
      intro: "Trail this Saturday: sunrise summit, meet at 6:00. Who’s in? 🥾",
      rules: [{ re: /sat|trail|hike|weather|rain|sun/i, r: ["Forecast looks clear all morning ☀️", "Bring layers, it’s cold at the top!", "I’ll pack snacks for everyone 🍫"] }],
      other: ["Count me in!", "Sounds perfect.", "I’ll bring the thermos ☕", "Can’t wait! 🏔️"],
      ping: ["Don’t forget your water bottle! 💧", "Photos from last week are up 📸"] },
    { id: "coach", name: "Coach Bot", kind: "bot", status: "Always here", av: robotAvatar,
      intro: "Hi, I’m Coach Bot 🤖 Tell me a goal and I’ll help you break it into small steps.",
      rules: [{ re: /goal|plan|start|learn|habit/i, r: ["Great goal! Start with just 10 minutes today.", "Break it into three small steps and do the first one now.", "Consistency beats intensity. Show up every day."] },
              { re: /tired|stuck|stress|busy|hard/i, r: ["That’s okay. Take a short break, then do one tiny thing.", "Progress, not perfection. You’ve got this 💪"] }],
      other: ["Tell me more about that.", "What’s one small step you could take today?", "I believe in you! 🌟"],
      ping: ["Daily nudge: drink some water 💧", "What’s one thing you’re proud of today?"] }
  ];
  function byId(id) { return CONTACTS.filter(function (c) { return c.id === id; })[0]; }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function pickReply(c, text, hasImg) {
    if (hasImg) return rnd(COMMON.photo);
    if (/\b(bye|goodnight|good night|see you|later)\b/i.test(text)) return rnd(COMMON.bye);
    if (/thank|thx|cheers/i.test(text)) return rnd(COMMON.thanks);
    if (/how are (you|u)|how'?s it going|how do you do/i.test(text)) return rnd(COMMON.how);
    if (/\b(hi|hello|hey|yo|hola)\b/i.test(text)) return rnd(COMMON.greet);
    for (var i = 0; c.rules && i < c.rules.length; i++) if (c.rules[i].re.test(text)) return rnd(c.rules[i].r);
    if (/\?\s*$/.test(text)) return rnd(COMMON.q);
    return rnd(c.other);
  }

  // ---------- State (saved in this browser only) ----------
  var KEY = "chatterly-v1", state = { name: "Guest " + (10 + Math.floor(Math.random() * 90)), msgs: {}, unread: {} }, active = "ava", typingTimers = {};
  function id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.msgs) state = s; } catch (e) {}
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { // storage full (usually photos): drop photos from the oldest messages and retry once
      Object.keys(state.msgs).forEach(function (k) { state.msgs[k].forEach(function (m, i, a) { if (m.img && i < a.length - 5) delete m.img; }); });
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e2) {}
    }
  }
  function list(cid) { return state.msgs[cid] || (state.msgs[cid] = []); }
  function seed() {
    var t = Date.now() - 3600000;
    CONTACTS.forEach(function (c, i) {
      if (list(c.id).length) return;
      var from = c.kind === "group" ? c.members[0] : c.name;
      list(c.id).push({ id: id(), mine: false, name: c.kind === "room" ? "Chatterly" : from, text: c.intro, t: t + i * 60000 });
    });
    state.unread.ava = state.unread.ava || 0; save();
  }

  // ---------- Formatting ----------
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function timeStr(t) { var d = new Date(t); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function dayStr(t) {
    var d = new Date(t), n = new Date(), y = new Date(Date.now() - 86400000);
    if (d.toDateString() === n.toDateString()) return "Today";
    if (d.toDateString() === y.toDateString()) return "Yesterday";
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  function preview(m) { if (!m) return ""; return (m.mine ? "You: " : "") + (m.img && !m.text ? "📷 Photo" : m.text); }

  // ---------- Rendering ----------
  function renderList() {
    var q = $("search").value.trim().toLowerCase(), ul = $("convos"); ul.innerHTML = "";
    CONTACTS.slice().sort(function (a, b) {
      var la = list(a.id).slice(-1)[0], lb = list(b.id).slice(-1)[0];
      return (lb ? lb.t : 0) - (la ? la.t : 0);
    }).forEach(function (c) {
      var last = list(c.id).slice(-1)[0];
      if (q && (c.name + " " + (last ? last.text : "")).toLowerCase().indexOf(q) < 0) return;
      var li = document.createElement("li"), b = document.createElement("button"), n = state.unread[c.id] || 0;
      b.type = "button"; b.className = "cv"; if (c.id === active) b.setAttribute("aria-current", "true");
      b.innerHTML = '<span class="av">' + c.av() + '<i class="dot' + (c.kind === "group" ? " off" : "") + '"></i></span><span class="tx"><span class="nm"><span></span><small>' + (last ? timeStr(last.t) : "") +
        '</small></span><span class="pv"></span></span>' + (n ? '<span class="unread" aria-label="' + n + ' unread">' + n + "</span>" : "");
      b.querySelector(".nm span").textContent = c.name; b.querySelector(".pv").textContent = preview(last);
      b.onclick = function () { openConvo(c.id); };
      li.appendChild(b); ul.appendChild(li);
    });
  }
  function bubble(m, c) {
    var row = document.createElement("div"), group = c.kind === "group" || c.kind === "room";
    row.className = "row" + (m.mine ? " me" : "") + (m.react ? " hasr" : "");
    if (!m.mine) { var sm = document.createElement("span"); sm.className = "sm"; sm.innerHTML = c.kind === "bot" ? c.av() : avatar(m.name); row.appendChild(sm); }
    var b = document.createElement("div"); b.className = "bub"; b.title = "Double-click to react";
    if (group && !m.mine) { var w = document.createElement("span"); w.className = "who"; w.textContent = m.name; b.appendChild(w); }
    if (m.img) { var im = document.createElement("img"); im.src = m.img; im.alt = "Shared photo"; b.appendChild(im); }
    if (m.text) { var tx = document.createElement("span"); tx.textContent = m.text; b.appendChild(tx); }
    var tm = document.createElement("span"); tm.className = "tm"; tm.textContent = timeStr(m.t); b.appendChild(tm);
    if (m.react) { var r = document.createElement("span"); r.className = "react"; r.textContent = m.react; b.appendChild(r); }
    b.addEventListener("dblclick", function () { m.react = m.react ? "" : "❤️"; save(); renderMsgs(true); });
    row.appendChild(b);
    return row;
  }
  function renderMsgs(keepScroll) {
    var c = byId(active), box = $("msgs"), prev = box.scrollTop; box.innerHTML = "";
    var arr = list(active), lastDay = "";
    if (!arr.length) {
      box.innerHTML = '<div class="empty"><svg class="ill" viewBox="0 0 200 140" aria-hidden="true"><rect x="20" y="20" width="110" height="52" rx="22" fill="#6c5ce7"/><rect x="70" y="80" width="110" height="44" rx="20" fill="#ff6fb5"/><circle cx="52" cy="46" r="5" fill="#fff"/><circle cx="72" cy="46" r="5" fill="#fff"/><circle cx="92" cy="46" r="5" fill="#fff"/></svg><p>No messages yet. Say hello!</p></div>';
    }
    arr.forEach(function (m) {
      var d = dayStr(m.t);
      if (d !== lastDay) { var s = document.createElement("div"); s.className = "day"; s.textContent = d; box.appendChild(s); lastDay = d; }
      box.appendChild(bubble(m, c));
    });
    box.scrollTop = keepScroll ? prev : box.scrollHeight;
  }
  function renderHeader() {
    var c = byId(active);
    $("pName").textContent = c.name; $("pStatus").textContent = c.status; $("pAv").innerHTML = c.av();
  }
  function openConvo(cid) {
    active = cid; state.unread[cid] = 0; $("emojiPop").hidden = true;
    renderHeader(); renderMsgs(); renderList(); showTyping(false); save();
    $("app").classList.add("show-chat");
    if (window.innerWidth > 900) $("text").focus({ preventScroll: true });
  }

  // ---------- Sending and receiving ----------
  var chan = null;
  try { if ("BroadcastChannel" in window) chan = new BroadcastChannel("chatterly-room"); } catch (e) { chan = null; }
  if (!chan) byId("room").status = "Live sync isn’t supported in this browser";

  function addMsg(cid, m) {
    list(cid).push(m); if (list(cid).length > 120) list(cid).shift();
    if (cid !== active) state.unread[cid] = (state.unread[cid] || 0) + 1;
    save(); renderList();
    if (cid === active) { renderMsgs(); }
  }
  function showTyping(on, who) { $("typing").hidden = !on; $("typingWho").textContent = on ? who + " is typing…" : ""; }

  function botReply(c, text, hasImg) {
    var from = c.kind === "group" ? rnd(c.members) : c.name, line = pickReply(c, text, hasImg);
    var delay = reduce ? 300 : Math.min(2200, 700 + line.length * 22);
    if (active === c.id) showTyping(true, from);
    clearTimeout(typingTimers[c.id]);
    typingTimers[c.id] = setTimeout(function () {
      if (active === c.id) showTyping(false);
      addMsg(c.id, { id: id(), mine: false, name: from, text: line, t: Date.now() });
      if (c.kind === "group" && Math.random() < .45) {   // sometimes a second member chimes in
        var other = rnd(c.members.filter(function (x) { return x !== from; }));
        setTimeout(function () { addMsg(c.id, { id: id(), mine: false, name: other, text: rnd(c.other), t: Date.now() }); }, reduce ? 300 : 1200);
      }
    }, delay);
  }

  function send(text, img) {
    text = (text || "").trim(); if (!text && !img) return;
    var c = byId(active), m = { id: id(), mine: true, name: state.name, text: text, t: Date.now() };
    if (img) m.img = img;
    addMsg(active, m);
    if (c.kind === "room") { if (chan) chan.postMessage({ id: m.id, name: state.name, text: text, img: img || null, t: m.t }); }
    else botReply(c, text, !!img);
  }
  if (chan) chan.onmessage = function (e) {
    var d = e.data; if (!d || !d.id) return;
    if (list("room").some(function (x) { return x.id === d.id; })) return;
    addMsg("room", { id: d.id, mine: false, name: String(d.name || "Guest").slice(0, 20), text: String(d.text || "").slice(0, 500), img: d.img || undefined, t: d.t || Date.now() });
  };

  $("form").addEventListener("submit", function (e) { e.preventDefault(); var t = $("text").value; $("text").value = ""; $("emojiPop").hidden = true; send(t); $("text").focus(); });

  // Photos: shrink before sending so storage stays small
  $("photo").addEventListener("change", function (e) {
    var f = e.target.files[0]; e.target.value = ""; if (!f || !/^image\//.test(f.type)) return;
    var url = URL.createObjectURL(f), im = new Image();
    im.onload = function () {
      var s = Math.min(1, 640 / Math.max(im.width, im.height)), cv = document.createElement("canvas");
      cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
      cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url); send("", cv.toDataURL("image/jpeg", .75));
    };
    im.onerror = function () { URL.revokeObjectURL(url); };
    im.src = url;
  });

  // ---------- Emoji ----------
  var EMOJI = ["😀", "😂", "😍", "😎", "🥳", "😅", "😭", "🤔", "👍", "👏", "🙏", "💪", "❤️", "🔥", "✨", "🎉", "🌈", "🍕", "☕", "🚀", "🐶", "🌟", "💜", "👋"];
  EMOJI.forEach(function (em) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = em; b.setAttribute("aria-label", "Insert " + em);
    b.onclick = function () {
      var t = $("text"), s = t.selectionStart == null ? t.value.length : t.selectionStart, e = t.selectionEnd == null ? s : t.selectionEnd;
      t.value = t.value.slice(0, s) + em + t.value.slice(e); t.focus(); t.setSelectionRange(s + em.length, s + em.length);
    };
    $("emojiPop").appendChild(b);
  });
  $("emojiBtn").onclick = function (e) { e.stopPropagation(); var p = $("emojiPop"); p.hidden = !p.hidden; this.setAttribute("aria-expanded", !p.hidden); };
  document.addEventListener("click", function (e) { if (!$("emojiPop").contains(e.target) && e.target !== $("emojiBtn")) { $("emojiPop").hidden = true; $("emojiBtn").setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") $("emojiPop").hidden = true; });

  // ---------- Other controls ----------
  $("search").addEventListener("input", renderList);
  $("back").onclick = function () { $("app").classList.remove("show-chat"); };
  $("clear").onclick = function () {
    if (!window.confirm("Clear this conversation on this device?")) return;
    state.msgs[active] = []; save(); renderMsgs(); renderList();
  };
  $("myName").value = state.name;
  $("myName").addEventListener("input", function (e) { state.name = e.target.value.trim().slice(0, 20) || "Guest"; $("meAv").innerHTML = avatar(state.name); save(); });
  $("meAv").innerHTML = avatar(state.name);

  // Contacts message you from time to time so unread badges feel alive
  function ping() {
    var pool = CONTACTS.filter(function (c) { return c.ping && c.id !== active; });
    if (!pool.length) return;
    var c = rnd(pool), from = c.kind === "group" ? rnd(c.members) : c.name;
    addMsg(c.id, { id: id(), mine: false, name: from, text: rnd(c.ping), t: Date.now() });
  }
  setTimeout(ping, reduce ? 4000 : 9000); setInterval(ping, 45000);

  // ---------- Start ----------
  seed(); renderHeader(); renderMsgs(); renderList();
  $("app").classList.remove("show-chat");
})();