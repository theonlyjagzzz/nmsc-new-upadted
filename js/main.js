// Shared header/footer + renderers. Pages only contain empty containers; content lives in data.js
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const insta = (h) => `https://www.instagram.com/${h}`;

// ---------- Header & Footer (edit once, shows on all pages) ----------
const PAGES = [["index.html", "Home & Events"], ["past-events.html", "Past Events"], ["about.html", "About & Team"]];
const here = location.pathname.split("/").pop() || "index.html";

$("#header").innerHTML = `
  <div class="bar wrap">
    <a href="index.html" aria-label="NMSC home"><img class="logo" src="images/logo.png" alt="Navi Mumbai Sports Club"></a>
    <nav>${PAGES.map(([u, t]) => `<a href="${u}" class="${u === here ? "on" : ""}">${t}</a>`).join("")}</nav>
    ${SITE.joinLink
      ? `<a class="btn" href="${SITE.joinLink}" target="_blank" rel="noopener">Join NMSC</a>`
      : `<button class="btn" type="button">Join NMSC</button>`}
  </div>`;

$("#footer").innerHTML = `
  <div class="wrap fgrid">
    <div><img class="flogo" src="images/logo.png" alt="NMSC"><p class="big">One Club. One Community. One Sports Family.</p>
      <p class="mute">खेळाडूंसाठी हक्काचे व्यासपीठ<br>(A Rightful Platform for Athletes)</p></div>
    <div><h4>Contact Us</h4><p>${SITE.phones.replace(" | ", "<br>")}</p></div>
    <div><h4>Follow Us</h4><p><a href="${insta(SITE.instaHandle)}" target="_blank" rel="noopener">Instagram (@${SITE.instaHandle})</a></p></div>
  </div>
  <p class="copy">© 2026 Navi Mumbai Sports Club. By Students, For Students.</p>`;

// ---------- People cards (leaders, core, volunteers share one design) ----------
const person = (p) => `
  <article class="pcard hov">
    <div class="ph zoom"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.remove()"></div>
    <div class="pbody">
      <h3>${p.name}</h3>
      <span class="role">${p.role}</span>
      ${p.desc ? `<p>${p.desc}</p>` : ""}
      ${p.insta ? `<a class="pill-link" href="${insta(p.insta)}" target="_blank" rel="noopener">@${p.insta}</a>` : ""}
    </div>
  </article>`;
[["#leaders", LEADERS], ["#core", CORE], ["#volunteers", VOLUNTEERS]].forEach(([s, d]) => {
  if ($(s)) $(s).innerHTML = d.map(person).join("");
});

// ---------- Sponsors ----------
if ($("#sponsors")) {
  $("#sponsors").innerHTML = SPONSORS.map((x) => `
    <div class="sponsor hov"><div class="logo-box zoom"><img src="${x.img}" alt="${x.name}"></div>
    <h3>${x.name}</h3><span class="role">${x.type}</span></div>`).join("");
}

// ---------- Carousel (scroll-snap + arrows + dots + autoplay) ----------
function carousel(root, autoMs) {
  const track = $(".track", root), n = track.children.length;
  root.insertAdjacentHTML("beforeend",
    `<button class="arrow l" aria-label="Previous">‹</button><button class="arrow r" aria-label="Next">›</button>
     <div class="dots">${Array.from({ length: n }, (_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("")}</div>`);
  const dots = $$(".dots button", root);
  const goTo = (i) => track.scrollTo({ left: ((i % n) + n) % n * track.clientWidth, behavior: "smooth" });
  const cur = () => Math.round(track.scrollLeft / track.clientWidth);
  const paint = () => dots.forEach((d, i) => d.classList.toggle("on", i === cur()));
  $(".l", root).onclick = () => goTo(cur() - 1);
  $(".r", root).onclick = () => goTo(cur() + 1);
  dots.forEach((d, i) => (d.onclick = () => goTo(i)));
  track.addEventListener("scroll", paint);
  paint();
  if (autoMs && n > 1) {
    let t = setInterval(() => goTo(cur() + 1), autoMs);
    root.onmouseenter = () => clearInterval(t);
    root.onmouseleave = () => (t = setInterval(() => goTo(cur() + 1), autoMs));
  }
}

if ($("#slider")) {
  $("#slider").innerHTML = `<div class="track">${SLIDES.map((x) =>
    `<div class="slide photo zoom"><img src="${x.img}" alt="${x.caption}" onerror="this.remove()"><span>${x.caption}</span></div>`).join("")}</div>`;
  carousel($("#slider"), 4500);
}

if ($("#journey")) {
  $("#journey").innerHTML = `<div class="track">${JOURNEY.map((j, i) => `
    <div class="jslide">
      <div class="jimg zoom"><img src="${j.img}" alt="${j.title}" style="object-position:${j.pos || "center"}"></div>
      <div class="jtext"><span class="jdate">${j.date}</span><h3>${j.title}</h3><p>${j.text}</p>
      <span class="jcount">${i + 1} / ${JOURNEY.length}</span></div>
    </div>`).join("")}</div>`;
  carousel($("#journey"), 7000);
}

// ---------- Past events: cards + popup with winners ----------
if ($("#events")) {
  $("#events").innerHTML = EVENTS.map((e, i) => `
    <article class="ecard hov">
      <button class="eposter zoom" data-i="${i}" aria-label="View winners of ${e.title}">
        <img src="${e.poster}" alt="${e.title} poster"><span class="hint">🏆 View winners</span>
      </button>
      <div class="ebody">
        <span class="tag">${e.tag}</span>
        <h3>${e.title}</h3>
        <ul class="chips"><li>📅 ${e.date}</li><li>📍 ${e.venue}</li></ul>
        <p>${e.summary}</p>
        <div class="thumbs">${e.winners.slice(0, 4).map((w) => `<img src="${w.img}" alt="">`).join("")}
          ${e.winners.length > 4 ? `<span>+${e.winners.length - 4}</span>` : ""}</div>
        <button class="btn" data-i="${i}">View winners &amp; details</button>
      </div>
    </article>`).join("");

  document.body.insertAdjacentHTML("beforeend",
    `<div id="modal" class="modal" role="dialog" aria-modal="true" aria-label="Event details"><div class="sheet"><button class="x" aria-label="Close">×</button><div class="mbody"></div></div></div>
     <div id="lightbox" class="modal" role="dialog" aria-label="Photo"><button class="x" aria-label="Close">×</button><img alt=""></div>`);
  const modal = $("#modal"), lb = $("#lightbox");
  const close = () => { modal.classList.remove("on"); lb.classList.remove("on"); document.body.style.overflow = ""; };

  const open = (i) => {
    const e = EVENTS[i];
    $(".mbody", modal).innerHTML = `
      <img class="mposter" src="${e.poster}" alt="${e.title} poster">
      <div class="minfo">
        <span class="tag">${e.tag}</span>
        <h2>${e.title}</h2>
        ${e.about.map((t) => `<p class="mute">${t}</p>`).join("")}
        <ul class="details">${e.details.map((d) => `<li>${d}</li>`).join("")}</ul>
        <h3>🏆 Winners</h3>
        <div class="winners">${e.winners.map((w) => `
          <figure class="hov"><div class="zoom"><img src="${w.img}" alt="${w.label}" data-zoom></div>
          <figcaption><b>${w.label}</b><span>${w.sub}</span></figcaption></figure>`).join("")}</div>
      </div>`;
    modal.classList.add("on");
    document.body.style.overflow = "hidden";
    modal.scrollTop = 0; $(".sheet", modal).scrollTop = 0;
  };

  $$("#events [data-i]").forEach((b) => (b.onclick = () => open(+b.dataset.i)));
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal || ev.target.classList.contains("x")) close();
    if (ev.target.hasAttribute("data-zoom")) { $("img", lb).src = ev.target.src; lb.classList.add("on"); }
  });
  lb.addEventListener("click", () => lb.classList.remove("on"));
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    lb.classList.contains("on") ? lb.classList.remove("on") : close();
  });
}

// ---------- Links ----------
$$("[data-insta]").forEach((a) => (a.href = insta(SITE.instaHandle)));
$$("[data-wa]").forEach((a) => (a.href = SITE.whatsapp));
