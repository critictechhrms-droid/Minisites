(() => {
  "use strict";

  const profile = window.CardProfile;
  const catalog = window.CardCatalog;
  const initialMode = document.querySelector('meta[name="card-mode"]')?.content || "exec";
  const entries = [...catalog.originals, ...catalog.modes];
  const defaults = Object.fromEntries(entries.map(m => [m.id,m.theme]));
  const themes = catalog.themes.map(t => t[0]);
  const experience = document.querySelector("#experience");
  entries.forEach(m => experience.add(new Option(m.label + " · " + m.title,m.id)));
  const themeControl = document.querySelector("#theme");
  themeControl.replaceChildren(new Option("Mode default","auto"));
  catalog.themes.forEach(([id,label]) => themeControl.add(new Option(label,id)));
  const card = document.querySelector("#card");
  const themeSelect = document.querySelector("#theme");
  const dialog = document.querySelector("#qr-dialog");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(pointer: fine)");
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const e = escapeHtml;
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(profile.address);
  const whatsapp = "https://wa.me/" + profile.phone.replace(/\D/g, "");
  const booking = profile.bookingUrl || "mailto:" + profile.email + "?subject=Meeting%20request";
  const external = (url, label, cls = "action") => `<a class="${cls}" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
  const link = (url, label, cls = "action") => `<a class="${cls}" href="${e(url)}">${e(label)}</a>`;
  const save = '<button type="button" class="primary" data-action="save">Save contact</button>';
  const qr = '<button type="button" class="action" data-action="qr">Show QR</button>';
  const share = '<button type="button" class="action" data-action="share">Share</button>';
  const contactList = () => `<dl class="contact-list">
    <div><dt>Phone</dt><dd><a href="tel:${e(profile.phone)}">${e(profile.phoneLabel)}</a></dd></div>
    <div><dt>Email</dt><dd><a href="mailto:${e(profile.email)}">${e(profile.email)}</a></dd></div>
    <div><dt>Website</dt><dd>${external(profile.website, new URL(profile.website).hostname, "")}</dd></div>
    <div><dt>Address</dt><dd>${external(maps, profile.address, "")}</dd></div>
  </dl>`;
  const layouts = {
    exec: () => `<div class="exec-grid">
      <section class="panel exec-hero">
        <p class="eyebrow">Corporate consulting · Company profile</p>
        <h1>Corporate Briefing</h1><p class="collection-company">${e(profile.company)}</p>
        <p class="muted">${e(profile.bio)}</p>
        <div class="actions">${link(booking, "Request a meeting", "primary")}${save}</div>
      </section>
      <section class="panel stack"><p class="eyebrow">Contact directory</p><h2>Reach the team</h2>${contactList()}</section>
      <section class="panel stack"><p class="eyebrow">Company profile</p><h2>Credentials & focus</h2>
        <details><summary>Business focus</summary><div class="detail"><p>${e(profile.tagline)} · Export enquiries</p></div></details>
        <details><summary>Location</summary><div class="detail"><p>${e(profile.address)}</p></div></details>
        <details><summary>Company website</summary><div class="detail">${external(profile.website, "Visit website")}</div></details>
      </section>
      <section class="panel stack"><p class="eyebrow">Share this profile</p><h2>Stay connected</h2><div class="actions">${qr}${share}</div>
        <div class="actions">${external("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(profile.address),"Directions")}
        ${external("https://www.facebook.com/search/pages/?q="+encodeURIComponent(profile.company),"Facebook search")}
        ${external("https://www.instagram.com/explore/search/keyword/?q="+encodeURIComponent(profile.company),"Instagram search")}</div>
      </section>
    </div>`,
    studio: () => `<div class="studio-grid">
      <section class="panel studio-hero"><div class="spotlight" aria-hidden="true"></div>
        <p class="eyebrow">Studio / Digital profile</p>
        <h1 aria-label="Studio Showcase">${"Studio Showcase".split(" ").map((w,i) => `<span class="word" style="--i:${i}" aria-hidden="true">${e(w)}</span>`).join("")}</h1>
        <p class="muted">${e(profile.company)} · ${e(profile.tagline)}</p>
      </section>
      <section class="panel studio-info"><p class="tag"><i class="status-dot"></i>Card online</p><h2>Connect</h2>
        <div class="actions magnetic">${save}${qr}${share}</div>
      </section>
      <section class="panel studio-project"><p class="eyebrow">Explore / Preview strip</p><h2>Highlights</h2>
        <div class="project-tabs" aria-label="Select highlight">${profile.projects.map((p,i) => `<button type="button" data-project="${i}" aria-pressed="${i===0}">${e(p.category)}</button>`).join("")}</div>
        <div id="project-preview" class="project-preview" aria-live="polite"></div>
      </section>
      <section class="panel studio-contact"><p class="eyebrow">Contact / 01</p>${contactList()}</section>
    </div>`,
    nfc: () => `<section class="panel nfc-card">
      <p class="eyebrow">Quick connect</p><h1>Instant Contact</h1><p class="muted">${e(profile.company)} · ${e(profile.tagline)}</p>
      <div class="actions">${save}${external(whatsapp,"WhatsApp")}${link("tel:"+profile.phone,"Call")}${link("mailto:"+profile.email,"Email")}</div>
      <div class="actions">${qr}${share}</div>
    </section>`
  };
  let mode = "exec", theme = "auto", noticeTimer, lastFocus, stopMotion = () => {};
  function expandedLayout(item) {
    return window.CardCompositions({item,profile,e,save,qr,share,contactList,external,link,booking,whatsapp});
  }
  function readUrl() {
    const params = new URL(location.href).searchParams;
    mode = document.body.classList.contains("standalone") ? initialMode :
      Object.hasOwn(defaults, params.get("mode")) ? params.get("mode") : initialMode;
    theme = themes.includes(params.get("theme")) ? params.get("theme") : "auto";
  }
  function updateUrl() {
    const url = new URL(location.href);
    if (!document.body.classList.contains("standalone")) url.searchParams.set("mode", mode);
    if (theme === "auto") url.searchParams.delete("theme");
    else url.searchParams.set("theme", theme);
    try { history.pushState({}, "", url); } catch { /* Local file history may be restricted. */ }
  }
  function shareUrl() {
    const url = new URL(location.protocol === "file:" ? profile.canonical : location.href);
    url.search = ""; url.hash = "";
    if (!document.body.classList.contains("standalone")) url.searchParams.set("mode", mode);
    if (theme !== "auto") url.searchParams.set("theme", theme);
    return url.href;
  }
  function preview(index) {
    const p = profile.projects[index];
    const el = document.querySelector("#project-preview");
    if (!el || !p) return;
    el.innerHTML = `<p class="tag">${e(p.category)}</p><h3>${e(p.title)}</h3><p class="muted">${e(p.text)}</p>${link(p.url,"Open highlight")}`;
    card.querySelectorAll("[data-project]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.project) === index)));
  }
  function render() {
    stopMotion();
    document.body.dataset.mode = mode;
    document.body.dataset.theme = theme === "auto" ? defaults[mode] : theme;
    themeSelect.value = theme;
    experience.value = mode;
    const current = entries.find(m => m.id===mode);
    document.title = current.title + " · " + profile.company;
    document.querySelector("#card-footer").textContent = profile.company;
    document.body.dataset.experience = mode;
    document.querySelectorAll(".switcher [data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    card.innerHTML = layouts[mode] ? layouts[mode]() : expandedLayout(current);
    if (mode === "studio" || !layouts[mode]) preview(0);
    const stopPointer = installMotion();
    const stopLayout = installLayoutMotion();
    stopMotion = () => { stopPointer(); stopLayout(); };
  }

  function installLayoutMotion() {
    if (reduced.matches) return () => {};
    const cleanup = [];
    if (mode === "studio") {
      // Sample a spring with stiffness 320 and damping 22 for the word entrance.
      let position=0, velocity=0;
      const frames=[{transform:"translateY(24px) scale(.94)",opacity:0}];
      for(let i=1;i<=48;i++) {
        const dt=1/60;
        velocity+=(320*(1-position)-22*velocity)*dt;
        position+=velocity*dt;
        frames.push({transform:`translateY(${24*(1-position)}px) scale(${.94+.06*position})`,opacity:Math.min(1,position*2)});
      }
      frames.push({transform:"none",opacity:1});
      card.querySelectorAll(".word").forEach((word,i) => {
        const animation=word.animate(frames,{duration:800,delay:i*45,fill:"both",easing:"linear"});
        cleanup.push(() => animation.cancel());
      });
    }
    if (mode === "exec") {
      card.querySelectorAll("details").forEach(detail => {
        const summary=detail.querySelector("summary"), content=detail.querySelector(".detail");
        let animation;
        const toggle=event => {
          event.preventDefault();
          if(animation) animation.cancel();
          const opening=!detail.open;
          detail.open=true;
          const height=content.scrollHeight;
          animation=content.animate(
            [{height:(opening?0:height)+"px",opacity:opening?0:1},
             {height:(opening?height:0)+"px",opacity:opening?1:0}],
            {duration:420,easing:"cubic-bezier(.22,1,.36,1)"}
          );
          animation.onfinish=() => { detail.open=opening; animation=null; };
        };
        summary.addEventListener("click",toggle);
        cleanup.push(() => { summary.removeEventListener("click",toggle); animation?.cancel(); });
      });
    }
    return () => cleanup.forEach(fn => fn());
  }

  // Damped spring integration, with bounded time steps for smooth pointer motion.
  function spring(target, draw, stiffness = 320, damping = 22) {
    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, frame = 0, previous = 0;
    function tick(now) {
      const dt = Math.min((now - (previous || now - 16)) / 1000, .032);
      previous = now;
      vx += (stiffness*(tx-x)-damping*vx)*dt;
      vy += (stiffness*(ty-y)-damping*vy)*dt;
      x += vx*dt; y += vy*dt; draw(x,y);
      if (Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy) > .03) frame = requestAnimationFrame(tick);
      else { frame = 0; previous = 0; draw(tx,ty); }
    }
    function set(a,b) { tx=a; ty=b; if (!frame) frame=requestAnimationFrame(tick); }
    return { set, reset:() => set(0,0), cancel:() => cancelAnimationFrame(frame) };
  }
  function installMotion() {
    if (reduced.matches || !finePointer.matches) return () => {};
    const clean = [];
    function listen(el, type, fn) {
      el.addEventListener(type, fn, {passive:true});
      clean.push(() => el.removeEventListener(type,fn));
    }
    if (mode === "exec") {
      const hero = card.querySelector(".exec-hero");
      let frame = 0, x = 0, y = 0;
      listen(hero,"pointermove",ev => {
        const r=hero.getBoundingClientRect();
        x=((ev.clientX-r.left)/r.width-.5)*8;
        y=-((ev.clientY-r.top)/r.height-.5)*8;
        if (!frame) frame=requestAnimationFrame(() => { hero.style.transform=`perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`; frame=0; });
      });
      listen(hero,"pointerleave",() => { cancelAnimationFrame(frame); frame=0; hero.style.transform=""; });
      clean.push(() => cancelAnimationFrame(frame));
    }
    if (mode === "studio") {
      const hero=card.querySelector(".studio-hero");
      let frame=0, px=0, py=0;
      listen(hero,"pointermove",ev => {
        const r=hero.getBoundingClientRect(); px=ev.clientX-r.left; py=ev.clientY-r.top;
        if (!frame) frame=requestAnimationFrame(() => {
          hero.style.setProperty("--x",px+"px"); hero.style.setProperty("--y",py+"px"); frame=0;
        });
      });
      clean.push(() => cancelAnimationFrame(frame));
      card.querySelectorAll(".magnetic > *").forEach(el => {
        const s=spring(el,(x,y) => { el.style.transform=`translate3d(${x}px,${y}px,0)`; });
        listen(el,"pointermove",ev => {
          const r=el.getBoundingClientRect();
          s.set((ev.clientX-r.left-r.width/2)*.22,(ev.clientY-r.top-r.height/2)*.22);
        });
        listen(el,"pointerleave",s.reset);
        clean.push(s.cancel);
      });
    }
    return () => clean.forEach(fn => fn());
  }
  function notify(message) {
    const n=document.querySelector("#notice"); n.textContent=message;
    clearTimeout(noticeTimer); noticeTimer=setTimeout(() => n.textContent="",3000);
  }
  function downloadContact() {
    const esc = s => String(s).replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
    const vcf = ["BEGIN:VCARD","VERSION:3.0","FN:"+esc(profile.company),"N:"+esc(profile.company)+";;;;",
      "ORG:"+esc(profile.company),"TEL;TYPE=WORK,VOICE:"+profile.phone,"EMAIL;TYPE=WORK:"+profile.email,
      "URL:"+profile.website,"ADR;TYPE=WORK:;;"+esc(profile.address)+";;;;","END:VCARD",""].join("\r\n");
    const url=URL.createObjectURL(new Blob([vcf],{type:"text/vcard;charset=utf-8"}));
    const a=document.createElement("a"); a.href=url; a.download="contact.vcf";
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),1000);
  }
  function showQr() {
    const code=new window.CardQRCode(-1,2);
    code.addData(shareUrl()); code.make();
    const n=code.getModuleCount(), quiet=4;
    let path="";
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(code.isDark(r,c)) path+=`M${c+quiet} ${r+quiet}h1v1h-1z`;
    document.querySelector("#qr-image").innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+8} ${n+8}" role="img" aria-label="QR code for this card" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path fill="#111" d="${path}"/></svg>`;
    lastFocus=document.activeElement; dialog.showModal();
  }
  async function shareLink() {
    const url=shareUrl();
    try {
      if(navigator.share) { await navigator.share({title:profile.company,url}); return; }
      if(navigator.clipboard) { await navigator.clipboard.writeText(url); notify("Link copied"); return; }
    } catch(err) { if(err.name==="AbortError") return; }
    window.prompt("Copy this card link",url);
  }
  document.querySelector(".switcher").addEventListener("click",ev => {
    const b=ev.target.closest("[data-mode]");
    if(!b || b.dataset.mode===mode) return;
    mode=b.dataset.mode; updateUrl(); render();
  });
  document.querySelector("#more-modes").addEventListener("click",() => {
    experience.focus();
    if (typeof experience.showPicker === "function") {
      try { experience.showPicker(); } catch { /* Focus still opens keyboard navigation. */ }
    }
  });
  experience.addEventListener("change",() => {
    mode=experience.value; updateUrl(); render();
  });
  themeSelect.addEventListener("change",() => { theme=themeSelect.value; updateUrl(); render(); });
  card.addEventListener("click",ev => {
    const b=ev.target.closest("button"); if(!b) return;
    if(b.dataset.project !== undefined) preview(Number(b.dataset.project));
    if(b.dataset.action==="save") downloadContact();
    if(b.dataset.action==="qr") showQr();
    if(b.dataset.action==="share") shareLink();
  });
  document.querySelector("#close-qr").addEventListener("click",() => dialog.close());
  document.querySelector("#qr-share").addEventListener("click",shareLink);
  dialog.addEventListener("close",() => lastFocus?.focus());
  dialog.addEventListener("click",ev => { if(ev.target===dialog) dialog.close(); });
  window.addEventListener("popstate",() => { readUrl(); render(); });
  reduced.addEventListener("change",() => { stopMotion(); render(); });
  readUrl(); render();
})();
