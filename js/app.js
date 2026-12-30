/* NeuroAI Lab homepage — 화면 렌더링 (데이터는 js/data/*.js) */
(function () {
  "use strict";

  const SITE = window.LAB_SITE;
  const M = window.LAB_MEMBERS;
  const PUBS = window.LAB_PUBLICATIONS;
  const CONF = window.LAB_CONFERENCES;
  const JR = window.LAB_JOURNALS || { list: [] };
  const main = document.getElementById("main");

  /* ── helpers ─────────────────────────────────── */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (url, label, cls) => `<a href="${esc(url)}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ""}>${label}</a>`;
  const CAT = {
    ij: { en: "International Journals", ko: "국제 학술지" },
    ic: { en: "International Conferences/Workshops", ko: "국제 학술대회" },
    dj: { en: "Domestic Journals", ko: "국내 학술지" },
    dc: { en: "Domestic Conferences/Workshops", ko: "국내 학술대회" },
    patent: { en: "Patents", ko: "특허" }
  };
  const PUB_KEYS = ["ij", "ic", "dj", "dc"];

  /* ── people & authorship ─────────────────────── */
  const PROF = M.professor;
  const PEOPLE = [];
  PEOPLE.push(Object.assign({ kind: "professor" }, PROF));
  M.students.forEach((s) => PEOPLE.push(Object.assign({ kind: "student" }, s)));
  (M.researchers || []).forEach((s) => PEOPLE.push(Object.assign({ kind: "researcher" }, s)));
  M.alumni.forEach((s) => PEOPLE.push(Object.assign({ kind: "alumni" }, s)));
  PEOPLE.forEach((p) => { p.res = (p.authors || []).map((a) => ({ re: new RegExp(a.p, "g"), from: a.from, to: a.to })); });
  const BY_SLUG = Object.fromEntries(PEOPLE.map((p) => [p.slug, p]));

  const allPubs = [];
  PUB_KEYS.forEach((k) => PUBS[k].forEach((p) => { p.cat = k; allPubs.push(p); }));
  PUBS.patent.forEach((p, i) => { p.cat = "patent"; p.year = p.date ? +p.date.slice(0, 4) : null; p.id = "pt-" + (PUBS.patent.length - i); });

  function rulesFor(person, year) {
    return person.res.filter((r) => (!r.from || (year && year >= r.from)) && (!r.to || (year && year <= r.to)));
  }
  function personHasPub(person, pub) {
    if (pub.lab === false) return pub.owner === person.slug;
    if (person.kind === "professor") return true;
    return rulesFor(person, pub.year).some((r) => { r.re.lastIndex = 0; return r.re.test(pub.authors); });
  }
  function personHasPatent(person, pt) { return pt.inventors.includes(person.ko); }
  const pubsOf = (person) => allPubs.filter((p) => personHasPub(person, p));
  const patentsOf = (person) => PUBS.patent.filter((p) => personHasPatent(person, p));
  PEOPLE.forEach((p) => { p.nPubs = pubsOf(p).filter((x) => x.lab !== false).length; p.nPat = patentsOf(p).length; });

  /* 저자 문자열에서 연구실 구성원 이름을 링크로 강조 */
  function authorsHTML(pub) {
    const s = pub.authors || "";
    const spans = [];
    PEOPLE.forEach((person) => {
      rulesFor(person, pub.year).forEach((r) => {
        r.re.lastIndex = 0;
        let m;
        while ((m = r.re.exec(s))) {
          if (!m[0]) { r.re.lastIndex++; continue; }
          spans.push({ a: m.index, b: m.index + m[0].length, person });
        }
      });
    });
    spans.sort((x, y) => x.a - y.a || y.b - x.b);
    let out = "", pos = 0;
    spans.forEach((sp) => {
      if (sp.a < pos) return;
      out += esc(s.slice(pos, sp.a));
      const cls = sp.person.kind === "professor" ? "pi" : "me";
      out += `<a class="${cls}" href="#/people/${sp.person.slug}" title="${esc(sp.person.ko)}">${esc(s.slice(sp.a, sp.b))}</a>`;
      pos = sp.b;
    });
    return out + esc(s.slice(pos));
  }
  function inventorsHTML(pt) {
    return pt.inventors.map((n) => {
      const p = PEOPLE.find((x) => x.ko === n);
      return p ? `<a class="${p.kind === "professor" ? "pi" : "me"}" href="#/people/${p.slug}">${esc(n)}</a>` : esc(n);
    }).join(", ");
  }
  const scholar = (title) => "https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + title + '"');

  function pubItem(p, no) {
    const metrics = [];
    if (p.metrics && p.metrics.IF) metrics.push(`<span class="metric">IF <b>${esc(p.metrics.IF)}</b></span>`);
    if (p.metrics && p.metrics.JCR) metrics.push(`<span class="metric">JCR <b>${esc(p.metrics.JCR)}</b></span>`);
    if (p.metrics && p.metrics.AR) metrics.push(`<span class="metric">채택률 <b>${esc(p.metrics.AR)}</b></span>`);
    if (p.award) metrics.push(`<span class="metric award">${esc(p.award)}</span>`);
    if (p.lab === false) metrics.push(`<span class="metric">연구실 합류 전 논문</span>`);
    const link = p.link
      ? ext(p.link, "논문 보기", "plink")
      : ext(scholar(p.title), "Google Scholar에서 찾기", "plink alt");
    return `<li class="pub">
      ${no !== false ? `<div class="no">${no != null ? esc(no) : ""}</div>` : ""}
      <div>
        <div class="t">${esc(p.title)}</div>
        <div class="a">${authorsHTML(p)}</div>
        <div class="v">${esc(p.venue)}</div>
        <div class="row">${metrics.join("")}${link}</div>
      </div></li>`;
  }
  function patentItem(p, no) {
    const parts = [`<span class="metric"><b>${esc(p.kind)}</b></span>`,
      `<span class="metric">${p.kind === "등록" ? "등록번호" : "출원번호"} ${esc(p.number)}</span>`];
    if (p.date) parts.push(`<span class="metric">${p.kind === "등록" ? "등록일" : "출원일"} ${esc(p.date)}</span>`);
    const kipris = "https://www.kipris.or.kr/khome/search/searchResult.do?queryText=" + encodeURIComponent(p.number.replace(/-0000$/, ""));
    return `<li class="pub">
      <div class="no">${no != null ? esc(no) : ""}</div>
      <div>
        <div class="t">${esc(p.title)}</div>
        ${p.title_en ? `<div class="v" style="font-style:normal">${esc(p.title_en)}</div>` : ""}
        <div class="a">${inventorsHTML(p)}</div>
        <div class="row">${parts.join("")}${ext(kipris, "KIPRIS에서 보기", "plink alt")}</div>
      </div></li>`;
  }

  /* ── conference helpers ──────────────────────── */
  const DAY = 86400000;
  const now = () => new Date();
  const kstParts = (d) => {
    const f = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false });
    const o = {};
    f.formatToParts(d).forEach((p) => { o[p.type] = p.value; });
    if (o.hour === "24") o.hour = "00";
    return o;
  };
  const kstDate = (d) => { const o = kstParts(d); return `${o.year}.${o.month}.${o.day} (${o.weekday})`; };
  const kstTime = (d) => { const o = kstParts(d); return `${o.hour}:${o.minute}`; };
  const kstYM = (d) => { const o = kstParts(d); return { y: +o.year, m: +o.month }; };
  function origStr(iso, tz) {
    const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    return m ? `${+m[2]}/${+m[3]} ${m[4]}:${m[5]} ${tz}` : iso;
  }
  function dday(d) {
    const ms = d - now();
    if (ms < 0) return { cls: "past", label: "마감", sub: "" };
    const days = Math.floor(ms / DAY);
    const hours = Math.floor((ms % DAY) / 3600000);
    const cls = days < 7 ? "u1" : days < 30 ? "u2" : days < 90 ? "u3" : "u4";
    return { cls, label: days === 0 ? "D-Day" : `D-${days}`, sub: days < 7 ? `${hours}시간 남음` : "" , days };
  }
  const AREA = { ML: "ML·AI", CV: "Vision", SP: "음성·신호", BIO: "의공학·헬스케어", NLP: "NLP", HCI: "HCI", DM: "데이터마이닝", RO: "로보틱스", KR: "국내학회" };
  const STATUS = { confirmed: "확정", tentative: "잠정", tba: "미공지", legacy: "기존 목록" };
  /* deadline이 비어 있으면 마감일 미공지(tba)로 다룸 */
  CONF.upcoming.forEach((c) => { c.d = c.deadline ? new Date(c.deadline) : null; c.a = c.abstract ? new Date(c.abstract) : null; if (!c.d) c.status = "tba"; });
  CONF.legacy.forEach((c) => { c.d = new Date(c.deadline); c.status = "legacy"; });
  /* 학회 등급: CORE A* = Top-tier */
  const RANKS = CONF.ranks || {};
  CONF.upcoming.concat(CONF.legacy).forEach((c) => { c.rank = RANKS[c.short] || null; c.top = !!(c.rank && c.rank.core === "A*"); });
  const topBadge = (c) => (c.top ? ' <span class="top" title="CORE A* 등급 학회">Top-tier</span>' : "");
  const rankStr = (r) => (r ? [r.core && `CORE ${r.core}`, r.ccf && `CCF ${r.ccf}`].filter(Boolean).join(" · ") : "");

  function gcal(c) {
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const end = new Date(c.d.getTime() + 30 * 60000);
    const text = `[마감] ${c.short} ${c.year}`;
    const details = `${c.full || ""}\n원본 마감: ${origStr(c.deadline, c.tz)}\n${c.link || ""}\n(NeuroAI Lab 학회 마감일 페이지)`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}&dates=${fmt(c.d)}/${fmt(end)}&details=${encodeURIComponent(details)}`;
  }

  function dlRow(c) {
    const tba = !c.d;
    const dd = tba ? { cls: "tba", label: "미공지", sub: "" } : dday(c.d);
    const past = dd.cls === "past";
    const areas = (c.area || []).length ? `<span class="area">${c.area.map((a) => esc(AREA[a] || a)).join(", ")}</span>` : "";
    const acts = [];
    if (c.link) acts.push(ext(c.link, "공식 사이트"));
    else acts.push(`<span class="muted">공식 사이트 미공개</span>`);
    if (!past && !tba) acts.push(ext(gcal(c), "구글 캘린더에 추가"));
    return `<article class="dl${past ? " is-past" : ""}">
      <div class="dday ${dd.cls}">${dd.label}${dd.sub ? `<small>${dd.sub}</small>` : ""}</div>
      <div>
        <div class="nm"><b>${esc(c.short)} ${esc(c.year)}${c.lab ? ' <span class="star" title="연구실 주요 학회">★</span>' : ""}</b>${topBadge(c)}
          ${tba ? "" : `<span class="st ${c.status}">${STATUS[c.status] || ""}</span>`}${areas}</div>
        ${c.full ? `<div class="full">${esc(c.full)}</div>` : ""}
        <div class="info"><span><span class="muted">개최</span> ${esc(c.confDate || "미정")}</span><span><span class="muted">장소</span> ${esc(c.place || "미정")}</span>${rankStr(c.rank) ? `<span><span class="muted">등급</span> ${esc(rankStr(c.rank))}</span>` : ""}</div>
        ${c.note ? `<div class="note">※ ${esc(c.note)}</div>` : ""}
        <div class="acts">${acts.join("")}</div>
      </div>
      <div class="when">${tba ? "" : `
        <div class="kst">${kstDate(c.d)} <small>${kstTime(c.d)} KST</small></div>
        <div class="orig">원본 ${esc(origStr(c.deadline, c.tz))}</div>
        ${c.a ? `<div class="abs">초록 ${kstDate(c.a)} ${kstTime(c.a)} KST</div>` : ""}`}
      </div>
    </article>`;
  }

  /* ── layout helpers ──────────────────────────── */
  /* crumb: 하위 페이지에서만 상위 경로를 보여줌 (없으면 생략) */
  function pageHead(crumb, title, desc, sub) {
    return `<section class="page-head"><div class="wrap">
      ${crumb ? `<div class="crumb">${crumb}</div>` : ""}<h1>${title}</h1>${desc ? `<p>${desc}</p>` : ""}${sub || '<div class="rule"></div>'}
    </div></section>`;
  }
  function subnav(items, active) {
    return `<nav class="subnav">${items.map(([href, label, key, count]) =>
      `<a href="${href}" class="${key === active ? "on" : ""}">${label}${count != null ? `<span class="count">${count}</span>` : ""}</a>`).join("")}</nav>`;
  }
  const photoHTML = (p) => p.photo
    ? `<img src="${esc(p.photo)}" alt="${esc(p.ko)} ${esc(p.en || "")}" loading="lazy">`
    : `<div class="avatar" aria-hidden="true">${esc(p.ko.slice(0, 1))}</div>`;

  /* ── pages ───────────────────────────────────── */
  function pageHome() {
    const upcoming = CONF.upcoming.filter((c) => c.d && c.d > now()).sort((a, b) => a.d - b.d).slice(0, 6);
    const counts = Object.fromEntries(PUB_KEYS.map((k) => [k, PUBS[k].filter((p) => p.lab !== false).length]));
    const recent = allPubs.filter((p) => p.lab !== false && (p.cat === "ij" || p.cat === "ic"))
      .sort((a, b) => (b.year - a.year) || ((b.month || 0) - (a.month || 0))).slice(0, 5);
    const cover = SITE.cover;
    const C = SITE.contact;
    return `
    <section class="intro">
      <div class="wrap intro-top">
        <div class="lockup-box${SITE.lockupArt ? " art-" + SITE.lockupArt : ""}"><h1 class="lockup">
          <span class="sr">NeuroAI Lab, Neuroengineering and Artificial Intelligence Lab</span>
          <span class="lines" aria-hidden="true">
            <span class="ln"><b>Neuro</b>engineering &amp;</span>
            <span class="ln"><b>A</b>rtificial</span>
            <span class="ln"><b>I</b>ntelligence <b class="lab">Lab</b></span>
          </span>
        </h1></div>
        <div class="intro-side">
          <p class="name-ko">${esc(SITE.nameKo)} <span class="en">${esc(SITE.name)}</span><span class="dept">${esc(SITE.deptKo)}</span></p>
          <p class="intro-text">${[].concat(SITE.intro).map((l) => `<span>${esc(l).replace(/(\S+-\S+)/g, '<span class="nw">$1</span>')}</span>`).join("")}</p>
          <p class="intro-links"><a href="#/research">연구 분야</a><a href="#/publications">논문</a><a href="#/members">구성원</a><a href="#/conference">학회 마감일</a></p>
        </div>
      </div>
      <div class="wrap"><div class="recruit">
        <h2>대학원생·학부연구생 모집</h2>
        <p>${esc(SITE.recruit)}</p>
        <p class="how"><a href="mailto:${esc(C.email)}">${esc(C.email)}</a><a href="#/contact">연구실 위치</a></p>
      </div></div>
      ${cover ? `<figure class="wrap cover"><img src="${esc(cover.img)}" alt="NeuroAI Lab 구성원 단체 사진"><figcaption>${esc(cover.caption)}</figcaption></figure>` : ""}
    </section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><h2>Research</h2><a href="#/research">연구 분야 자세히 보기</a></div>
      <div class="areas">
        ${SITE.research.topics.map((t) => `<a class="area-col" href="#/research/topics">
          <h3>${esc(t.en)}</h3><p class="ko">${esc(t.ko)}</p>
          <ul>${t.items.slice(0, 3).map(([e]) => `<li>${esc(e)}</li>`).join("")}</ul></a>`).join("")}
      </div>
    </div></section>

    <section class="section"><div class="wrap home-cols">
      <div>
        <div class="sec-head"><h2>News</h2><a href="#/board/news">전체 소식</a></div>
        <ul class="news-list">
          ${SITE.news.slice(0, 6).map((n) => `<li><span class="news-date">${esc(n.date.replace("-", "."))}</span><span>${esc(n.text)}</span></li>`).join("")}
        </ul>
      </div>
      <div>
        <div class="sec-head"><h2>다가오는 학회 마감</h2><a href="#/conference">전체 일정</a></div>
        <ul class="mini-dl">
          ${upcoming.map((c) => { const dd = dday(c.d); return `<li>
            <span class="dday ${dd.cls}">${dd.label}</span>
            <span><b>${esc(c.short)} ${c.year}</b>${c.lab ? ' <span class="star" title="연구실 주요 학회">★</span>' : ""}${topBadge(c)} <span class="st ${c.status}">${STATUS[c.status]}</span><br><span class="s">${esc(c.place || "")}</span></span>
            <span class="k">${kstDate(c.d)}<br><span class="s">${kstTime(c.d)} KST</span></span></li>`; }).join("")}
        </ul>
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><h2>Recent Publications</h2><a href="#/publications">전체 논문</a></div>
      <p class="pub-counts">국제 학술지 <b>${counts.ij}</b>편, 국제 학술대회 <b>${counts.ic}</b>편, 국내 학술지·학술대회 <b>${counts.dj + counts.dc}</b>편, 특허 <b>${PUBS.patent.length}</b>건</p>
      <ol class="pubs plain">${recent.map((p) => pubItem(p, false)).join("")}</ol>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><h2>Professor</h2><a href="#/people/${PROF.slug}">약력과 논문 보기</a></div>
      <div class="prof-home">
        <img src="${esc(PROF.photoWide || PROF.photo)}" alt="연구실에서 찍은 최영석 교수 사진" loading="lazy">
        <div>
          <p class="pname">${esc(PROF.ko)}<span>${esc(PROF.title)}</span></p>
          <p class="pos">${esc(PROF.position)}, ${esc(PROF.affiliation)}</p>
          <ul class="timeline">${PROF.experience.slice(0, 5).map(([w, t]) => `<li><span class="when">${esc(w)}</span><span>${esc(t)}</span></li>`).join("")}</ul>
          <dl class="kv">
            <dt>Email</dt><dd><a href="mailto:${esc(PROF.email)}">${esc(PROF.email)}</a></dd>
            <dt>Office</dt><dd>${esc(PROF.office)}</dd>
          </dl>
        </div>
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><h2>Code</h2>${ext(SITE.github, "github.com/Neuro-AI-Lab")}</div>
      <ul class="repo-list">
        ${SITE.repos.map((r) => `<li>${ext(SITE.github + "/" + r.name, esc(r.name))}<span>${esc(r.desc)}</span></li>`).join("")}
      </ul>
    </div></section>`;
  }

  function studentCard(s) {
    s = BY_SLUG[s.slug] || s;
    const cnt = [s.nPubs ? `논문 ${s.nPubs}편` : "", s.nPat ? `특허 ${s.nPat}건` : ""].filter(Boolean).join(", ");
    return `<a class="person" href="#/people/${s.slug}">
      <div class="photo">${photoHTML(s)}</div>
      <div>
        <div class="name"><b>${esc(s.en || s.ko)}</b>${s.en ? `<small>${esc(s.ko)}</small>` : ""}${s.role ? `<span class="role-tag">${esc(s.role)}</span>` : ""}</div>
        <div class="deg">${esc(s.degree || "")}</div>
        ${s.email ? `<div class="mail">${esc(s.email)}</div>` : ""}
        ${(s.interests || []).length ? `<div class="ints">${s.interests.map(esc).join(", ")}</div>` : ""}
        ${cnt ? `<div class="cnt">${cnt}</div>` : ""}
      </div></a>`;
  }

  function pageMembers(sub) {
    const tabs = subnav([["#/members", "All", ""], ["#/members/professor", "Professor", "professor"], ["#/members/students", "Students", "students"],
      ["#/members/researcher", "Researcher", "researcher"], ["#/members/alumni", "Alumni", "alumni"]], sub || "");
    const show = (k) => !sub || sub === k;
    const groups = [["phd", "Ph.D. Students", "석박사통합과정"], ["ms", "M.S. Students", "석사과정"], ["intern", "Intern", "학부연구생"]];
    let html = pageHead("", "Members", "", tabs);
    html += `<div class="wrap">`;
    if (show("professor")) {
      html += `<section class="section"><div class="sec-head"><h2>Professor</h2></div>
        <div class="prof-card">
          <div class="photo">${photoHTML(PROF)}</div>
          <div>
            <h3 style="font-size:24px;margin-bottom:2px">${esc(PROF.title)} <span class="muted" style="font-weight:500;font-size:17px">${esc(PROF.ko)} 교수</span></h3>
            <div class="muted">${esc(PROF.position)}, ${esc(PROF.affiliation)}</div>
            <dl class="kv">
              <dt>Email</dt><dd><a href="mailto:${esc(PROF.email)}">${esc(PROF.email)}</a></dd>
              <dt>Tel</dt><dd>${esc(PROF.tel)}</dd>
              <dt>Office</dt><dd>${esc(PROF.office)}</dd>
              <dt>Education</dt><dd>${PROF.education.map(esc).join("<br>")}</dd>
            </dl>
            <p style="margin:16px 0 0"><a class="textlink" href="#/people/${PROF.slug}">약력과 전체 논문 보기</a></p>
          </div>
        </div></section>`;
    }
    if (show("students")) {
      html += `<section class="section"><div class="sec-head"><h2>Students</h2><span class="aside">${M.students.length}명</span></div>`;
      groups.forEach(([g, title, note]) => {
        const list = M.students.filter((s) => s.group === g);
        if (!list.length) return;
        html += `<div class="group-title"><h3>${title}</h3><span class="n">${note ? note + ", " : ""}${list.length}명</span></div>
          <div class="people">${list.map(studentCard).join("")}</div>`;
      });
      html += `</section>`;
    }
    if (show("researcher")) {
      html += `<section class="section"><div class="sec-head"><h2>Researcher</h2></div>
        ${M.researchers.length ? `<div class="people">${M.researchers.map(studentCard).join("")}</div>` : `<div class="empty">현재 등록된 연구원이 없습니다.</div>`}</section>`;
    }
    if (show("alumni")) {
      html += `<section class="section"><div class="sec-head"><h2>Alumni</h2><span class="aside">${M.alumni.length}명</span></div>
        <div class="scroll"><table class="alumni"><thead><tr><th>이름</th><th>학위, 졸업</th><th>현재</th><th class="hide-sm">논문 / 특허</th></tr></thead><tbody>
        ${M.alumni.map((a) => { const p = BY_SLUG[a.slug]; return `<tr>
          <td><a href="#/people/${a.slug}"><b>${esc(a.ko)}</b></a>${a.en ? ` <span class="muted small">${esc(a.en)}</span>` : ""}</td>
          <td>${esc(a.degree)}, ${esc(a.grad)}</td>
          <td>${a.now ? esc(a.now) : '<span class="muted">-</span>'}</td>
          <td class="num hide-sm">${p.nPubs} / ${p.nPat}</td></tr>`; }).join("")}
        </tbody></table></div></section>`;
    }
    return html + `</div>`;
  }

  function pubSections(list, patents) {
    let html = "";
    PUB_KEYS.forEach((k) => {
      const l = list.filter((p) => p.cat === k);
      if (!l.length) return;
      html += `<div class="cat-title"><h3>${CAT[k].en}</h3><span>${CAT[k].ko} ${l.length}편</span></div>
        <ol class="pubs">${l.map((p, i) => pubItem(p, l.length - i)).join("")}</ol>`;
    });
    if (patents.length) {
      html += `<div class="cat-title"><h3>Patents</h3><span>특허 ${patents.length}건</span></div>
        <ol class="pubs">${patents.map((p, i) => patentItem(p, patents.length - i)).join("")}</ol>`;
    }
    return html || `<div class="empty">등록된 논문과 특허가 없습니다.</div>`;
  }

  function pagePerson(slug) {
    const p = BY_SLUG[slug];
    if (!p) return pageNotFound();
    const list = pubsOf(p);
    const patents = patentsOf(p);
    const n = (k) => list.filter((x) => x.cat === k && x.lab !== false).length;
    const status = p.kind === "professor" ? `${p.position}, ${p.affiliation}`
      : p.kind === "alumni" ? `Alumni, ${p.degree} (${p.grad})${p.now ? `, 현재 ${p.now}` : ""}` : p.degree;
    const links = Object.entries(p.links || {}).map(([k, v]) => ext(v, esc(k))).join("");
    const crumb = `<a href="#/members">Members</a> / <a href="#/members/${p.kind === "alumni" ? "alumni" : p.kind === "professor" ? "professor" : "students"}">${p.kind === "alumni" ? "Alumni" : p.kind === "professor" ? "Professor" : "Students"}</a>`;
    let html = pageHead(crumb,
      `${esc(p.en || p.ko)}${p.en ? `<span class="sub-en">${esc(p.ko)}</span>` : ""}${p.role ? `<span class="role-tag">${esc(p.role)}</span>` : ""}`, esc(status));
    html += `<div class="wrap"><section class="section">
      <div class="profile">
        <div><div class="photo">${photoHTML(p)}</div></div>
        <div>
          ${p.email ? `<div><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></div>` : ""}
          ${links ? `<div class="links">${links}</div>` : ""}
          ${p.education ? `<h3>Education</h3><ul class="timeline">${p.education.map((e) => `<li style="grid-template-columns:1fr">${esc(e)}</li>`).join("")}</ul>` : ""}
          ${p.experience ? `<h3>Professional Experience</h3><ul class="timeline">${p.experience.map(([w, t]) => `<li><span class="when">${esc(w)}</span><span>${esc(t)}</span></li>`).join("")}</ul>` : ""}
          ${p.interests ? `<h3>Research Interests</h3><p>${p.interests.map(esc).join(", ")}</p>` : ""}
          <div class="pstats">
            <div class="pstat"><b>${n("ij")}</b><span>국제 학술지</span></div>
            <div class="pstat"><b>${n("ic")}</b><span>국제 학술대회</span></div>
            <div class="pstat"><b>${n("dj") + n("dc")}</b><span>국내 논문</span></div>
            <div class="pstat"><b>${patents.length}</b><span>특허</span></div>
          </div>
          ${p.verify ? `<div class="notice">확인 필요: ${esc(p.verify)}</div>` : ""}
        </div>
      </div></section>
      <section class="section"><div class="sec-head"><h2>Publications &amp; Patents</h2></div>
        <p class="muted small">연구실 논문 목록에서 저자 표기로 찾아 연결했습니다. 파란 이름을 누르면 해당 구성원 페이지로 이동합니다.</p>
        ${pubSections(list, patents)}
      </section></div>`;
    return html;
  }

  const pubState = { q: "", who: "", year: "" };
  function pagePublications(cat) {
    const counts = Object.fromEntries(PUB_KEYS.map((k) => [k, PUBS[k].filter((p) => p.lab !== false).length]));
    counts.patent = PUBS.patent.length;
    const tabs = subnav([["#/publications", "All", "", Object.values(counts).reduce((a, b) => a + b, 0)]]
      .concat(Object.keys(CAT).map((k) => [`#/publications/${k}`, CAT[k].en, k, counts[k]])), cat || "");
    const years = [...new Set(allPubs.map((p) => p.year).concat(PUBS.patent.map((p) => p.year)).filter(Boolean))].sort((a, b) => b - a);
    const peopleOpts = PEOPLE.filter((p) => p.kind !== "professor" && (p.nPubs || p.nPat))
      .map((p) => `<option value="${p.slug}">${esc(p.ko)}${p.kind === "alumni" ? " (졸업)" : ""} ${p.nPubs + p.nPat}건</option>`).join("");
    return pageHead("", cat ? CAT[cat].en : "Publications",
      "파란 이름을 누르면 해당 구성원의 논문 목록으로 이동합니다. 원문 링크가 없는 논문은 Google Scholar 검색으로 연결됩니다.", tabs) +
      `<div class="wrap"><section class="section">
        <div class="filters">
          <input type="search" id="pf-q" placeholder="제목, 저자, 학회 검색" value="${esc(pubState.q)}" aria-label="논문 검색">
          <select id="pf-who" aria-label="구성원 선택"><option value="">구성원 전체</option>${peopleOpts}</select>
          <select id="pf-year" aria-label="연도 선택"><option value="">연도 전체</option>${years.map((y) => `<option>${y}</option>`).join("")}</select>
          <span class="result" id="pf-n"></span>
        </div>
        <div id="pf-list"></div>
      </section></div>`;
  }
  function renderPubList(cat) {
    const box = document.getElementById("pf-list");
    if (!box) return;
    const q = pubState.q.trim().toLowerCase();
    const who = pubState.who ? BY_SLUG[pubState.who] : null;
    const yr = pubState.year ? +pubState.year : null;
    const cats = cat ? [cat] : Object.keys(CAT);
    let total = 0, html = "";
    cats.forEach((k) => {
      const l = k === "patent" ? PUBS.patent.slice() : PUBS[k].filter((p) => p.lab !== false);
      const numbered = l.map((p, i) => ({ p, no: l.length - i }));
      const f = numbered.filter(({ p }) => {
        if (yr && p.year !== yr) return false;
        if (who && !(k === "patent" ? personHasPatent(who, p) : personHasPub(who, p))) return false;
        if (q) {
          const hay = (k === "patent" ? [p.title, p.title_en, p.inventors.join(" "), p.number] : [p.title, p.authors, p.venue]).join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      total += f.length;
      if (!f.length) return;
      const item = ({ p, no }) => (k === "patent" ? patentItem(p, no) : pubItem(p, no));
      if (!cat) html += `<div class="cat-title"><h3>${CAT[k].en}</h3><span>${CAT[k].ko} ${f.length}${k === "patent" ? "건" : "편"}</span></div>`;
      if (cat && k !== "patent") {
        // 단일 분류 화면: 연도별로 묶어서 표시
        [...new Set(f.map((x) => x.p.year))].forEach((y) => {
          const items = f.filter((x) => x.p.year === y);
          html += `<div class="year-head">${y || "연도 미상"}<span>${items.length}편</span></div><ol class="pubs">${items.map(item).join("")}</ol>`;
        });
      } else {
        html += `<ol class="pubs">${f.map(item).join("")}</ol>`;
      }
    });
    box.innerHTML = html || `<div class="empty">조건에 맞는 항목이 없습니다.</div>`;
    document.getElementById("pf-n").textContent = `${total}건`;
  }
  function bindPubFilters(cat) {
    const q = document.getElementById("pf-q"), w = document.getElementById("pf-who"), y = document.getElementById("pf-year");
    if (!q) return;
    w.value = pubState.who; y.value = pubState.year;
    q.addEventListener("input", () => { pubState.q = q.value; renderPubList(cat); });
    w.addEventListener("change", () => { pubState.who = w.value; renderPubList(cat); });
    y.addEventListener("change", () => { pubState.year = y.value; renderPubList(cat); });
    renderPubList(cat);
  }

  function pageResearch(sub) {
    const R = SITE.research;
    const tabs = subnav([["#/research", "Overview", ""], ["#/research/topics", "Research Topics", "topics"], ["#/research/projects", "Research Projects", "projects"], ["#/research/challenge", "Challenge", "challenge"]], sub || "");
    const titles = { topics: "Research Topics", projects: "Research Projects", challenge: "Challenge" };
    let html = pageHead("", titles[sub] || "Research", "", tabs);
    html += `<div class="wrap">`;
    if (!sub) {
      html += `<section class="section"><div class="sec-head"><h2>Research Interests</h2></div><div class="interest-grid">
        <ul class="interest-list">${R.interests.map((r) => `<li><b>${esc(r[0])}</b> <span>${esc(r[1])}</span>${r[2] ? `<br><b>${esc(r[2])}</b> <span>${esc(r[3])}</span>` : ""}</li>`).join("")}</ul>
        <img src="${esc(R.figure)}" alt="연구 분야 이미지" loading="lazy">
      </div></section>`;
    }
    if (!sub || sub === "topics") {
      html += `<section class="section">${sub ? "" : '<div class="sec-head"><h2>Research Topics</h2></div>'}<div class="topics">
        ${R.topics.map((t) => `<div class="topic card"><h3>${esc(t.en)}<small>${esc(t.ko)}</small></h3>
          <ul>${t.items.map(([e, k]) => `<li>${esc(e)} <span>(${esc(k)})</span></li>`).join("")}</ul></div>`).join("")}
      </div></section>`;
    }
    if (!sub || sub === "projects") {
      const table = (rows) => `<table class="ptable"><thead><tr><th>Project Title</th><th>Role</th><th>Period</th><th>Sponsor</th></tr></thead><tbody>
        ${rows.map(([t, r, p, s]) => `<tr><td>${esc(t)}</td><td class="r">${r ? esc(r) : '<span class="muted">-</span>'}</td><td class="p">${esc(p)}</td><td class="s">${esc(s)}</td></tr>`).join("")}</tbody></table>`;
      html += `<section class="section"><div class="sec-head"><h2>Ongoing Projects</h2><span class="aside">${SITE.projects.ongoing.length}건</span></div>${table(SITE.projects.ongoing)}</section>
        <section class="section"><div class="sec-head"><h2>Completed Projects</h2><span class="aside">${SITE.projects.completed.length}건</span></div>${table(SITE.projects.completed)}</section>`;
    }
    if (!sub || sub === "challenge") {
      const ch = (c) => `<div class="challenge"><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p>
        <div class="meta"><span>${esc(c.period)}</span><span>${esc(c.host)}</span>${c.link ? `<span>${ext(c.link, "관련 링크")}</span>` : ""}</div></div>`;
      html += (SITE.challenges.ongoing.length ? `<section class="section"><div class="sec-head"><h2>Ongoing Challenges</h2></div>${SITE.challenges.ongoing.map(ch).join("")}</section>` : "") + `
        <section class="section"><div class="sec-head"><h2>Completed Challenges</h2></div>${SITE.challenges.completed.length ? SITE.challenges.completed.map(ch).join("") : '<div class="empty">없음</div>'}</section>`;
    }
    return html + `</div>`;
  }

  function pageCourses() {
    const cur = SITE.courses.filter((c) => c.current);
    const past = SITE.courses.filter((c) => !c.current);
    const byYear = {};
    past.forEach((c) => { (byYear[c.year] = byYear[c.year] || []).push(c); });
    const li = (s) => { const g = /· Graduate$/.test(s); return `<li>${esc(s.replace(/ · Graduate$/, ""))}${g ? '<span class="grad">대학원</span>' : ""}</li>`; };
    const years = Object.keys(byYear).sort((a, b) => b - a);
    return pageHead("", "Courses", "최영석 교수 담당 강의") +
      `<div class="wrap"><section class="section">
        ${cur.map((c) => `<div class="course-current"><h2>${c.year} ${c.term} <span class="muted" style="font-size:16px;font-weight:500">이번 학기</span></h2><ul>${c.list.map(li).join("")}</ul></div>`).join("")}
      </section><section class="section"><div class="sec-head"><h2>Past Courses</h2><span class="aside">${years[years.length - 1]}–${years[0]}</span></div><div class="course-years">
        ${years.map((y) => `<div class="course-year"><h3>${y}</h3>
          ${byYear[y].map((c) => `<div class="term">${c.term}</div><ul>${c.list.map(li).join("")}</ul>`).join("")}</div>`).join("")}
      </div></section></div>`;
  }

  function pageNews() {
    const tagName = { award: "수상", paper: "논문", member: "구성원", notice: "공지" };
    return pageHead("", "News", "", subnav([["#/board/news", "News", "news"], ["#/board/gallery", "Gallery", "gallery"]], "news")) +
      `<div class="wrap"><section class="section"><ul class="news-full">
        ${SITE.news.map((n, i) => `<li><div class="d">${esc(n.date.replace("-", "."))}</div><div>
          ${tagName[n.tag] ? `<span class="tag tag-${n.tag}">${tagName[n.tag]}</span>` : ""}${esc(n.text)}
          ${n.link ? ` ${ext(n.link, esc(n.linkLabel || "링크"))}` : ""}
          ${n.img ? `<div class="imgs">${n.img.map((src, j) => `<button data-lb="news-${i}" data-idx="${j}" aria-label="사진 크게 보기"><img src="${esc(src)}" alt="${esc(n.caption || n.text)}" loading="lazy" data-cap="${esc(n.caption || "")}"></button>`).join("")}</div>` : ""}
          ${n.caption ? `<div class="small muted" style="margin-top:6px">${esc(n.caption)}</div>` : ""}
        </div></li>`).join("")}
      </ul></section></div>`;
  }

  const evImgs = (e) => Array.from({ length: e.imgs }, (_, j) => `assets/img/gallery/ev${String(e.n).padStart(2, "0")}-${j}.jpg`);
  function pageGallery() {
    const byYear = {};
    SITE.gallery.forEach((e) => { const y = e.date.slice(0, 4); (byYear[y] = byYear[y] || []).push(e); });
    return pageHead("", "Gallery", "", subnav([["#/board/news", "News", "news"], ["#/board/gallery", "Gallery", "gallery"]], "gallery")) +
      `<div class="wrap"><section class="section">
        ${Object.keys(byYear).sort((a, b) => b - a).map((y) => `<h2 class="gal-year">${y}</h2><div class="gal-grid">
          ${byYear[y].map((e) => { const im = evImgs(e); return `<a class="gal-card" href="#/board/gallery/${e.id}">
            <div class="cover-img">${im.length ? `<img src="${im[0]}" alt="${esc(e.title)}" loading="lazy">` : `<div class="ph">사진 없음</div>`}</div>
            <div class="body"><b>${esc(e.title)}</b><span>${esc(e.date.replace("-", "."))}${im.length ? `, 사진 ${im.length}장` : ""}</span></div></a>`; }).join("")}
        </div>`).join("")}
        <h2 class="gal-year">2018–2019 사진</h2>
        <div class="photo-grid">${SITE.galleryMain.map((g, j) => `<figure><button data-lb="main" data-idx="${j}" aria-label="사진 크게 보기"><img src="${esc(g.img)}" alt="${esc(g.caption)}" loading="lazy" data-cap="${esc(g.caption)}"></button><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>
      </section></div>`;
  }
  function pageGalleryEvent(id) {
    const e = SITE.gallery.find((x) => x.id === id);
    if (!e) return pageNotFound();
    const im = evImgs(e);
    return pageHead(`<a href="#/board/gallery">Gallery</a>`, esc(e.title), `${esc(e.date.replace("-", "."))}<br>${esc(e.desc)}`) +
      `<div class="wrap"><section class="section">
        <p>${esc(e.people)}</p>
        ${im.length ? `<div class="photo-grid">${im.map((src, j) => `<button data-lb="ev" data-idx="${j}" aria-label="사진 크게 보기"><img src="${src}" alt="${esc(e.title)} 사진 ${j + 1}" loading="lazy" data-cap="${esc(e.title)}"></button>`).join("")}</div>`
          : `<div class="empty">기존 홈페이지에 등록된 사진이 없습니다.</div>`}
        <p style="margin-top:24px"><a class="back" href="#/board/gallery">Gallery 목록으로</a></p>
      </section></div>`;
  }

  function pageContact() {
    const C = SITE.contact;
    return pageHead("", "Contact", "") +
      `<div class="wrap"><section class="section"><div class="contact-grid">
        <div>
          <h3>${esc(C.professor)}</h3>
          <div class="contact-item"><div class="k">교수연구실 (Prof. Office)</div>${esc(C.office)}<br><span class="muted small">${esc(C.officeKo)}</span></div>
          <div class="contact-item"><div class="k">연구실 (Research Lab)</div>${esc(C.lab)}<br><span class="muted small">${esc(C.labKo)}</span></div>
          <div class="contact-item"><div class="k">Tel</div>${esc(C.tel)}</div>
          <div class="contact-item"><div class="k">Email</div><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></div>
          <div class="contact-item"><div class="k">GitHub</div>${ext(SITE.github, "github.com/Neuro-AI-Lab")}</div>
        </div>
        <div>
          <div class="map"><iframe src="${esc(C.map)}" title="광운대학교 참빛관 지도" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          <p class="small" style="margin-top:8px">${ext(C.mapLink, "Google 지도에서 열기")}</p>
        </div>
      </div></section></div>`;
  }

  const confState = { tab: "up", area: "", lab: false, top: false, hideEst: false };
  function pageConference() {
    const n = now();
    const up = CONF.upcoming.filter((c) => c.d && c.d >= n);
    const past = CONF.upcoming.filter((c) => c.d && c.d < n);
    const tbaN = CONF.upcoming.filter((c) => !c.d).length;
    const next = up.slice().sort((a, b) => a.d - b.d)[0];
    const nextLab = up.filter((c) => c.lab).sort((a, b) => a.d - b.d)[0];
    const areas = Object.keys(AREA);
    const ddN = next ? dday(next.d) : null;
    return pageHead("", `학회 마감일<span class="sub-en">Conference Deadlines</span>`,
      "2027년 학회 마감일을 마감 순서대로 정리했습니다. 시각은 모두 한국시간(KST)이고, 원래 기준 시간대(AoE, PT 등)를 함께 적었습니다.") +
      `<div class="wrap"><section class="section">
        <div class="dl-top">
          ${next ? `<div class="next-card">
            <div class="big ${ddN.cls}">${ddN.label}<small>가장 가까운 마감</small></div>
            <div><h3>${esc(next.short)} ${next.year}${next.lab ? ' <span class="star" title="연구실 주요 학회">★</span>' : ""}${topBadge(next)}</h3>
              <p>${kstDate(next.d)} ${kstTime(next.d)} KST</p>
              <p class="count" id="countdown"></p>
              ${nextLab && nextLab !== next ? `<p class="lab-next">연구실 주요 학회 중 다음 마감은 <b>${esc(nextLab.short)} ${nextLab.year}</b>, ${kstDate(nextLab.d)} (${dday(nextLab.d).label})</p>` : ""}
            </div></div>` : `<div class="next-card"><div><h3>예정된 마감이 없습니다</h3></div></div>`}
          <div class="legend">
            <div class="lg-row"><b>D-day</b><span class="dday u1">7일 미만</span><span class="dday u2">30일 미만</span><span class="dday u3">90일 미만</span><span class="dday u4">90일 이상</span></div>
            <div class="lg-row"><b>일정</b><span class="g"><span class="st confirmed">확정</span>공식 발표</span><span class="g"><span class="st tentative">잠정</span>비공식, 잠정</span><span class="g"><span class="st tba">미공지</span>마감일 발표 전</span></div>
            <div class="lg-row"><b><span class="star">★</span></b><span>연구실이 최근 논문을 냈거나 준비 중인 학회</span></div>
            <div class="lg-row"><b><span class="top">Top-tier</span></b><span>CORE 등급 A* 학회 (CORE: 호주 컴퓨터 학회 평가, A* = 최상위)</span></div>
          </div>
        </div>

        <div class="dl-tabs" role="tablist">
          <button data-tab="up" class="${confState.tab === "up" ? "on" : ""}">다가오는 마감<span class="c">${up.length + tbaN}</span></button>
          <button data-tab="year" class="${confState.tab === "year" ? "on" : ""}">2027 월별 보기</button>
          <button data-tab="past" class="${confState.tab === "past" ? "on" : ""}">지난 마감<span class="c">${past.length + CONF.legacy.length}</span></button>
          <button data-tab="jr" class="${confState.tab === "jr" ? "on" : ""}">주요 저널<span class="c">${JR.list.length}</span></button>
        </div>
        <div class="chips-filter" id="cf">
          <button data-area="" class="${!confState.area ? "on" : ""}">전체</button>
          ${areas.map((a) => `<button data-area="${a}" class="${confState.area === a ? "on" : ""}">${AREA[a]}</button>`).join("")}
          <span class="sep"></span>
          <button data-lab="1" class="star-btn star ${confState.lab ? "on" : ""}">★ 연구실 주요 학회</button>
          <button data-top="1" class="top-btn ${confState.top ? "on" : ""}">Top-tier만</button>
          <label><input type="checkbox" id="hide-est" ${confState.hideEst ? "checked" : ""}> 마감일 미공지 숨기기</label>
        </div>
        <div id="conf-body"></div>

        <div class="source-note">
          출처: ${ext("https://ccfddl.github.io/", "ccfddl")} 공개 데이터, 기존 홈페이지에 넣어 두었던 ${ext("https://nunoduarte.github.io/deadlines/", "AI Conference Deadlines")} 목록과 그 변경 이력, 각 학회 공식 사이트 (${esc(CONF.updated)} 기준).
          학회 등급(CORE·CCF)은 ccfddl 데이터에 수록된 값입니다. 저널 IF는 각 저널 공식 페이지(IEEE Xplore 등) 기준이며, 확인하지 못한 저널은 연구실 논문 기록의 값을 적었습니다 (${esc(JR.updated || "")} 기준).
          <b>미공지</b> 학회는 공식 마감일이 발표되면 채워 넣습니다. 투고 전에는 공식 CFP를 꼭 다시 확인하세요.
        </div>
      </section></div>`;
  }
  function confFilter(list) {
    return list.filter((c) => (!confState.area || (c.area || []).includes(confState.area)) && (!confState.lab || c.lab) && (!confState.top || c.top) && (!confState.hideEst || c.status !== "tba"));
  }
  /* 주요 저널: IF 높은 순, 진행 중인 특집호 마감을 D-day로 표시 */
  function labJournalCount(j) {
    if (!j.match) return 0;
    const m = j.match.toLowerCase();
    return (PUBS.ij || []).filter((p) => p.lab !== false && String(p.venue || "").toLowerCase().includes(m)).length;
  }
  function journalsHTML() {
    const n = now();
    const list = JR.list.filter((j) => !confState.area || (j.area || []).includes(confState.area))
      .map((j) => ({ ...j, labN: labJournalCount(j), si: (j.special || []).map((s) => ({ ...s, d: new Date(s.deadline) })).filter((s) => s.d >= n).sort((a, b) => a.d - b.d) }))
      .filter((j) => !confState.lab || j.labN > 0)
      .sort((a, b) => (parseFloat(b.IF) || 0) - (parseFloat(a.IF) || 0));
    const siN = list.reduce((k, j) => k + j.si.length, 0);
    const head = `<p class="muted small">연구실 연구 분야(뇌파·생체신호·감정 인식·AI)와 관련된 주요 저널을 IF 높은 순으로 모았습니다. 저널은 상시 투고이고, 진행 중인 특집호(Special Issue)가 있으면 마감일을 함께 보여 줍니다.${confState.lab ? " ★ 필터: 연구실이 논문을 낸 저널만 표시 중입니다." : ""}${confState.top ? " Top-tier 필터는 학회에만 적용됩니다." : ""} 진행 중인 특집호 ${siN}건.</p>`;
    if (!list.length) return head + `<div class="empty">조건에 맞는 저널이 없습니다.</div>`;
    return head + list.map((j) => {
      const areas = (j.area || []).length ? `<span class="area">${j.area.map((a) => esc(AREA[a] || a)).join(", ")}</span>` : "";
      const si = j.si.map((s) => { const dd = dday(s.d); return `<div class="si">
          <span class="dday ${dd.cls}">${dd.label}</span>
          <div><div class="si-t">특집호 · ${esc(s.title)}</div>
            <div class="si-m">마감 ${kstDate(s.d)} ${kstTime(s.d)} KST <span class="muted">(원본 ${esc(origStr(s.deadline, s.tz))})</span>${s.note ? ` · ${esc(s.note)}` : ""}</div>
            <div class="acts">${ext(s.link, "특집호 안내")}${ext(gcal({ short: j.short, year: "특집호", full: s.title, deadline: s.deadline, tz: s.tz, link: s.link, d: s.d }), "구글 캘린더에 추가")}</div></div>
        </div>`; }).join("");
      return `<article class="dl jr">
        <div class="if"><b>${esc(j.IF || "–")}</b><small>IF</small></div>
        <div>
          <div class="nm"><b>${esc(j.short)}</b>${j.labN ? ` <span class="star" title="연구실 게재 저널">★</span>` : ""}${areas}</div>
          <div class="full">${esc(j.full)}</div>
          <div class="info"><span><span class="muted">출판</span> ${esc(j.publisher || "")}</span>${j.labN ? `<span><span class="muted">연구실 게재</span> ${j.labN}편</span>` : ""}<span><span class="muted">IF 출처</span> ${esc(j.ifSrc || "")}</span></div>
          ${j.scope ? `<div class="scope">${esc(j.scope)}</div>` : ""}
          <div class="acts">${ext(j.link, "저널 홈")}</div>
          ${si}
        </div>
      </article>`;
    }).join("");
  }
  function renderConf() {
    const box = document.getElementById("conf-body");
    if (!box) return;
    const n = now();
    if (confState.tab === "up") {
      const list = confFilter(CONF.upcoming.filter((c) => c.d && c.d >= n)).sort((a, b) => a.d - b.d);
      const tba = confFilter(CONF.upcoming.filter((c) => !c.d));
      if (!list.length && !tba.length) { box.innerHTML = `<div class="empty">조건에 맞는 학회가 없습니다.</div>`; return; }
      const groups = [];
      list.forEach((c) => { const { y, m } = kstYM(c.d); const key = `${y}년 ${m}월`; let g = groups.find((x) => x.key === key); if (!g) groups.push(g = { key, items: [] }); g.items.push(c); });
      box.innerHTML = groups.map((g) => `<div class="month"><div class="month-head">${g.key}<span>${g.items.length}개 마감</span></div>${g.items.map(dlRow).join("")}</div>`).join("") +
        (tba.length ? `<div class="month"><div class="month-head">마감일 미공지<span>${tba.length}개</span></div><p class="muted small">공식 마감일이 아직 발표되지 않은 학회입니다. 발표되면 날짜를 채워 넣습니다.</p>${tba.map(dlRow).join("")}</div>` : "");
    } else if (confState.tab === "year") {
      const list = confFilter(CONF.upcoming).filter((c) => c.d && kstYM(c.d).y === 2027);
      const tbaN = confFilter(CONF.upcoming).filter((c) => !c.d).length;
      const curYM = kstYM(n);
      box.innerHTML = `<p class="muted small">2027년(KST 기준)에 마감되는 학회를 월별로 모았습니다. 취소선은 마감이 지난 학회입니다.${tbaN ? ` 마감일이 공지되지 않은 ${tbaN}개 학회는 '다가오는 마감' 탭 맨 아래에 있습니다.` : ""}</p><div class="year-grid">${Array.from({ length: 12 }, (_, i) => {
        const items = list.filter((c) => kstYM(c.d).m === i + 1).sort((a, b) => a.d - b.d);
        const isNow = curYM.y === 2027 && curYM.m === i + 1;
        return `<div class="ym${isNow ? " now" : ""}"><h4>${i + 1}월<span>${items.length ? items.length + "개" : ""}</span></h4>
          ${items.length ? `<ul>${items.map((c) => `<li class="${c.d < n ? "past" : ""}"><span class="d">${kstParts(c.d).day}일</span><span>${c.lab ? '<span class="star">★</span> ' : ""}${esc(c.short)}${c.top ? ' <span class="top sm" title="CORE A*">T</span>' : ""} ${c.year !== 2027 ? `<span class="e">'${String(c.year).slice(2)}</span>` : ""}${c.status === "tentative" ? ' <span class="e">(잠정)</span>' : ""}</span></li>`).join("")}</ul>` : `<div class="none">—</div>`}</div>`;
      }).join("")}</div>`;
    } else if (confState.tab === "jr") {
      box.innerHTML = journalsHTML();
    } else {
      const past27 = confFilter(CONF.upcoming.filter((c) => c.d && c.d < n)).sort((a, b) => b.d - a.d);
      const legacy = confFilter(CONF.legacy).sort((a, b) => b.d - a.d);
      box.innerHTML = `<h3 style="margin-top:4px">2027년 학회 중 마감이 지난 학회 <span class="muted" style="font-weight:500;font-size:14px">${past27.length}</span></h3>
        ${past27.map(dlRow).join("") || '<div class="empty">—</div>'}
        <h3 style="margin-top:32px">기존 홈페이지 Conference 목록 (2025–2026) <span class="muted" style="font-weight:500;font-size:14px">${legacy.length}</span></h3>
        <p class="muted small">기존 홈페이지 Conference 메뉴에 임베드되어 있던 트래커의 과거 등록 학회를 변경 이력에서 복원했습니다.</p>
        ${legacy.map(dlRow).join("") || '<div class="empty">—</div>'}`;
    }
  }
  /* 저널 탭에서는 학회 전용 필터(Top-tier, 미공지 숨기기, 국내학회)를 숨김 */
  function syncConfFilters() {
    const jr = confState.tab === "jr";
    document.querySelectorAll('#cf button[data-top], #cf button[data-area="KR"], #cf label').forEach((el) => { el.hidden = jr; });
  }
  let cdTimer = null;
  function bindConf() {
    document.querySelectorAll(".dl-tabs button").forEach((b) => b.addEventListener("click", () => {
      confState.tab = b.dataset.tab;
      history.replaceState(null, "", confState.tab === "up" ? "#/conference" : `#/conference/${confState.tab}`);
      document.querySelectorAll(".dl-tabs button").forEach((x) => x.classList.toggle("on", x === b));
      syncConfFilters();
      renderConf();
    }));
    document.querySelectorAll("#cf button[data-area]").forEach((b) => b.addEventListener("click", () => {
      confState.area = b.dataset.area;
      document.querySelectorAll("#cf button[data-area]").forEach((x) => x.classList.toggle("on", x === b));
      renderConf();
    }));
    const lb = document.querySelector("#cf button[data-lab]");
    lb.addEventListener("click", () => { confState.lab = !confState.lab; lb.classList.toggle("on", confState.lab); renderConf(); });
    const tb = document.querySelector("#cf button[data-top]");
    tb.addEventListener("click", () => { confState.top = !confState.top; tb.classList.toggle("on", confState.top); renderConf(); });
    document.getElementById("hide-est").addEventListener("change", (e) => { confState.hideEst = e.target.checked; renderConf(); });
    syncConfFilters();
    renderConf();
    const next = CONF.upcoming.filter((c) => c.d && c.d >= now()).sort((a, b) => a.d - b.d)[0];
    const el = document.getElementById("countdown");
    clearInterval(cdTimer);
    if (next && el) {
      const tick = () => {
        const ms = Math.max(0, next.d - now());
        const d = Math.floor(ms / DAY), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
        el.textContent = `${d}일 ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")} 남음`;
      };
      tick();
      cdTimer = setInterval(tick, 1000);
    }
  }

  function pageNotFound() {
    return pageHead("", "페이지를 찾을 수 없습니다", "") + `<div class="wrap section"><a class="btn" href="#/home">홈으로</a></div>`;
  }

  /* ── lightbox ────────────────────────────────── */
  const LB = document.getElementById("lightbox");
  let lbList = [], lbIdx = 0;
  function lbShow() {
    const img = lbList[lbIdx];
    LB.querySelector("img").src = img.src;
    LB.querySelector("img").alt = img.alt;
    LB.querySelector("figcaption").textContent = (img.dataset.cap || "") + (lbList.length > 1 ? `  (${lbIdx + 1}/${lbList.length})` : "");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lb]");
    if (!b) return;
    lbList = Array.from(document.querySelectorAll(`[data-lb="${b.dataset.lb}"] img`));
    lbIdx = +b.dataset.idx;
    LB.hidden = false;
    lbShow();
  });
  LB.querySelector(".lb-close").onclick = () => { LB.hidden = true; };
  LB.querySelector(".lb-prev").onclick = () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; lbShow(); };
  LB.querySelector(".lb-next").onclick = () => { lbIdx = (lbIdx + 1) % lbList.length; lbShow(); };
  LB.addEventListener("click", (e) => { if (e.target === LB || e.target.tagName === "FIGURE") LB.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (LB.hidden) return;
    if (e.key === "Escape") LB.hidden = true;
    if (e.key === "ArrowLeft") LB.querySelector(".lb-prev").click();
    if (e.key === "ArrowRight") LB.querySelector(".lb-next").click();
  });

  /* ── router ──────────────────────────────────── */
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });

  function route() {
    const parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
    const [p0, p1, p2] = parts;
    let html, after = null, title = "";
    clearInterval(cdTimer);
    switch (p0) {
      case "home": html = pageHome(); break;
      case "members": html = pageMembers(p1); title = "Members"; break;
      case "people": html = pagePerson(p1); title = (BY_SLUG[p1] || {}).ko || ""; break;
      case "research": html = pageResearch(p1); title = "Research"; break;
      case "publications": {
        const cat = CAT[p1] ? p1 : "";
        html = pagePublications(cat); after = () => bindPubFilters(cat); title = "Publications"; break;
      }
      case "courses": html = pageCourses(); title = "Courses"; break;
      case "board":
        if (p1 === "gallery" && p2) { html = pageGalleryEvent(decodeURIComponent(p2)); title = "Gallery"; }
        else if (p1 === "gallery") { html = pageGallery(); title = "Gallery"; }
        else { html = pageNews(); title = "News"; }
        break;
      case "contact": html = pageContact(); title = "Contact"; break;
      case "conference":
        confState.tab = p1 === "year" || p1 === "past" || p1 === "jr" ? p1 : "up";
        html = pageConference(); after = bindConf; title = "Conference Deadlines"; break;
      default: html = pageNotFound();
    }
    main.innerHTML = html;
    if (after) after();
    document.title = (title ? title + " | " : "") + "NeuroAI Lab | Kwangwoon University";
    document.body.classList.toggle("is-home", p0 === "home");
    const navKey = p0 === "people" ? "members" : p0;
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === navKey));
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  /* 이미 홈 화면일 때 로고(또는 Home 메뉴)를 누르면 hashchange가 일어나지 않으므로 직접 맨 위로 스크롤 */
  document.querySelectorAll('a[href="#/home"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const cur = location.hash.replace(/^#\/?/, "");
      if (cur === "" || cur === "home") {
        e.preventDefault();
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  route();
})();
