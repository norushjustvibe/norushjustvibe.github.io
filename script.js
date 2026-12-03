(() => {
  const view = document.getElementById("view");
  const pad = n => String(n).padStart(2, "0");

  /* ── 흰 테두리 잘라내기 (crops.js) ── */
  const cropOf = src => { const m = /\/([0-9a-f]{8})-/.exec(src); return m && typeof CROPS !== "undefined" ? CROPS[m[1]] : null; };
  // 썸네일(4:5 칸, object-fit: cover)에서 테두리가 안 보이도록 필요한 확대 배율
  const coverZoom = src => {
    const c = cropOf(src); if (!c) return 1;
    const [t, r, b, l, W, H] = c, R = W / H, box = 4 / 5;
    const fx = Math.min(1, box / R), fy = Math.min(1, R / box);
    return Math.max(1, fx / (1 - l - r), fy / (1 - t - b)) * 1.01;
  };

  /* ── 프로젝트 그리드 ── */
  function grid(filter) {
    const list = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    view.innerHTML = `<section class="grid">${list.map((p, i) => `
      <a class="card" href="#/p/${p.slug}" style="animation-delay:${Math.min(i, 12) * 40}ms">
        <div class="img"><img src="${p.cover}" alt="${p.title}" loading="lazy" style="--z:${coverZoom(p.cover).toFixed(3)}" /></div>
        <div class="cap">
          <span class="t">${p.title}</span>
          <span class="yr">${p.year || ""}</span>
          <span class="tags">${[p.client, ...p.tags].filter(Boolean).join(", ")}</span>
        </div>
      </a>`).join("")}</section>`;
  }

  /* ── 프로젝트 페이지 ── */
  /* 행(row) 레이아웃: 한 줄의 사진들을 같은 높이로 나란히 (가로비율만큼 너비 차지) */
  function rowsHTML(p) {
    let n = 0;
    return `<div class="rows">${p.rows.map(row => {
      if (row.gap) return `<div class="season-gap" aria-hidden="true"></div>`;   // 계절 사이 여백
      if (!Array.isArray(row)) return `<h3 class="row-title">${row.text.replace(/\n/g, "<br />")}</h3>`;   // 소제목
      const shape = im => {   // 칸 비율과 (테두리가 있으면) 잘라낸 위치
        const c = cropOf(im.src);
        if (!c) return { ratio: im.w / im.h, img: `style="aspect-ratio:${im.w}/${im.h}"` };
        const [t, r, b, l, W, H] = c, kw = 1 - l - r, kh = 1 - t - b;
        return { ratio: (W * kw) / (H * kh), crop: true,
          img: `class="cropped" style="width:${(100 / kw).toFixed(3)}%;height:${(100 / kh).toFixed(3)}%;left:${(-100 * l / kw).toFixed(3)}%;top:${(-100 * t / kh).toFixed(3)}%"` };
      };
      const S = row.map(shape);
      const lone = row.length === 1 && S[0].ratio < 1;   // 세로 사진 한 장은 너무 커지지 않게
      const small = row.length === 1 && row[0].small;          // 작게 놓인 사진
      const single = row.length === 1 && !lone && !small;   // 크게 한 장
      return `<div class="row${lone ? " lone" : ""}${small ? " small" : ""}${single ? " single" : ""}">${row.map((im, k) => `
        <div class="cell${S[k].crop ? " crop" : ""}" style="flex:${S[k].ratio.toFixed(4)}${S[k].crop ? `;aspect-ratio:${S[k].ratio.toFixed(4)}` : ""}">
          <img src="${im.src}" alt="${p.title} ${++n}" ${S[k].img} loading="${n < 4 ? "eager" : "lazy"}" />
        </div>`).join("")}</div>`;
    }).join("")}</div>`;
  }

  function project(p) {
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    view.innerHTML = `
      <article class="project">
        <header class="project-info">
          <div>
            <h1>${p.title}</h1>
            ${p.desc ? `<p class="desc">${p.desc.replace(/\n/g, "<br />")}</p>` : ""}
          </div>
          <ul class="meta">
            ${p.client ? `<li><span>client</span><span>${p.client}</span></li>` : ""}
            ${p.year ? `<li><span>year</span><span>${p.year}</span></li>` : ""}
            ${p.tags.length ? `<li><span>field</span><span>${p.tags.join(", ")}</span></li>` : ""}
            <li><span>type</span><span>${p.category === "commercial" ? "commercial" : "personal work"}</span></li>
          </ul>
        </header>
        ${p.rows ? rowsHTML(p) : `<div class="shots">
          ${p.images.map((src, i) => `
            <figure>
              <img src="${src}" alt="${p.title} ${i + 1}" loading="${i < 2 ? "eager" : "lazy"}" />
              <figcaption>${pad(i + 1)} / ${pad(p.images.length)}</figcaption>
            </figure>`).join("")}
        </div>`}
        <footer class="next">
          <span>next</span>
          <a href="#/p/${next.slug}">${next.title} →</a>
        </footer>
      </article>`;
  }

  /* ── About / Contact ── */
  function about() {
    view.innerHTML = `
      <section class="page">
        <img class="portrait" src="https://picsum.photos/seed/profile/800/1000" alt="작가 프로필 사진" />
        <p class="lead">상업 광고와 에디토리얼, 개인 작업을 오가며 사진을 만듭니다.
        제품과 공간, 인물이 가진 본래의 결을 담백하게 드러내는 것을 좋아합니다.</p>
        <p>여기에 작가 소개를 적어주세요. 사진을 시작하게 된 계기, 작업 철학,
        주로 다루는 분야(제품·푸드·인테리어·인물 등)를 2~3문단으로 정리하면 좋습니다.</p>
        <h2>info</h2>
        <ul class="meta">
          <li><span>Based in</span><span>Seoul, Korea</span></li>
          <li><span>Fields</span><span>Space, Brand visual, Editorial, Portraits</span></li>
          <li><span>Exhibition</span><span>2025 개인전 〈Quiet〉 — 갤러리 이름</span></li>
        </ul>
        <h2>selected clients</h2>
        <ul class="client-grid">${CLIENTS.map(c => `<li>${c}</li>`).join("")}</ul>
      </section>`;
  }
  function contact() {
    view.innerHTML = `
      <section class="page">
        <p class="lead">촬영 문의는 메일로 편하게 연락주세요.<br />
        일정, 촬영 내용, 예산을 함께 알려주시면 빠르게 답변드립니다.</p>
        <ul class="meta">
          <li><span>Email</span><a href="mailto:hello@example.com">hello@example.com</a></li>
          <li><span>Instagram</span><a href="https://instagram.com/" target="_blank" rel="noopener">@yourname</a></li>
          <li><span>Phone</span><a href="tel:+821000000000">010-0000-0000</a></li>
        </ul>
      </section>`;
  }

  /* ── 주소(#/...)에 따라 화면 전환 ── */
  function route() {
    const [a, b] = location.hash.replace(/^#\/?/, "").split("/");
    let page = "work", filter = "all", title = "no rush, just vibe — Photography";

    const p = a === "p" && PROJECTS.find(x => x.slug === b);
    if (p) { project(p); filter = p.category; title = `${p.title} — no rush, just vibe`; }
    else if (a === "about") { about(); page = "about"; filter = null; }
    else if (a === "contact") { contact(); page = "contact"; filter = null; }
    else { filter = a === "commercial" || a === "personal" ? a : "all"; grid(filter); }

    document.title = title;
    document.querySelectorAll("[data-page]").forEach(x => x.classList.toggle("is-active", x.dataset.page === page));
    document.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("is-active", x.dataset.filter === filter));
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
