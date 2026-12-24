window.CardCompositions = function ({item,profile,e,save,qr,share,contactList,external,link,booking,whatsapp}) {
  const title = `<p class="eyebrow">${e(item.kicker)}</p><h1>${e(item.title)}</h1>`;
  const name = `<p class="collection-company">${e(profile.company)}</p>`;
  const intro = `<p class="muted">${e(item.intro)}</p>`;
  const actions = `<div class="actions">${save}${qr}${share}</div>`;
  const direct = `<div class="actions">${external(whatsapp,"WhatsApp")}${link(booking,"Request a meeting")}</div>`;
  const contacts = `<section class="scene-contact"><p class="eyebrow">Contact directory</p><h2>Connect</h2>${contactList()}${direct}</section>`;
  const tabs = profile.projects.map((p,i) => `<button type="button" data-project="${i}" aria-pressed="${i===0}">${e(p.category)}</button>`).join("");
  const preview = `<div id="project-preview" class="project-preview" aria-live="polite"></div>`;
  const highlights = `<section class="scene-high"><p class="eyebrow">Selected information</p><h2>Highlights</h2><div class="project-tabs">${tabs}</div>${preview}</section>`;
  const numbered = `<div class="numbered-index">${profile.projects.map((p,i) => `<button data-project="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${e(p.category)}</button>`).join("")}</div>`;
  const mast = `<div class="scene-mast"><span>${e(profile.company)}</span><span>${e(item.kicker)}</span></div>`;
  function art(kind) {
    const lines = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join("");
    const shapes = {
      orbit: lines(8,i=>`<ellipse cx="150" cy="150" rx="${25+i*15}" ry="${12+i*9}" transform="rotate(-32 150 150)"/>`) + '<circle cx="150" cy="150" r="7"/>',
      rings: lines(10,i=>`<circle cx="150" cy="150" r="${12+i*14}"/>`),
      waves: lines(12,i=>`<path d="M0 ${22+i*23} Q75 ${-18+i*23} 150 ${22+i*23} T300 ${22+i*23}"/>`),
      leaf: lines(9,i=>`<path d="M150 280 Q${30+i*9} ${160-i*5} 150 ${20+i*10} Q${270-i*9} ${160-i*5} 150 280Z"/>`),
      grid: lines(11,i=>`<path d="M${i*30} 0V300 M0 ${i*30}H300"/>`),
      rays: lines(24,i=>`<path d="M150 150 L150 8" transform="rotate(${i*15} 150 150)"/>`),
      prism: lines(8,i=>`<path d="M150 ${12+i*13} L${290-i*12} 250 L${10+i*12} 250Z"/>`),
      arches: lines(9,i=>`<path d="M${12+i*14} 290 V150 A${138-i*14} ${138-i*14} 0 0 1 ${288-i*14} 150 V290"/>`),
      facets: lines(9,i=>`<path d="M${i*36} 0 L150 150 L${300-i*36} 300"/>`),
      horizon: lines(10,i=>`<path d="M0 ${110+i*i*2} H300"/>`) + '<circle cx="150" cy="85" r="42"/>',
      frame: lines(8,i=>`<rect x="${8+i*17}" y="${8+i*17}" width="${284-i*34}" height="${284-i*34}"/>`),
      mosaic: lines(25,i=>`<path d="M${i%5*60} ${Math.floor(i/5)*60} l60 0 -30 60Z"/>`),
      columns: lines(12,i=>`<path d="M${12+i*25} 15 V285"/>`),
      stamp: '<rect x="12" y="12" width="276" height="276" rx="4"/><circle cx="150" cy="150" r="98"/><path d="M50 150H250 M150 50V250"/>',
      focus: '<circle cx="150" cy="150" r="100"/><circle cx="150" cy="150" r="52"/><circle cx="150" cy="150" r="8"/>'
    };
    return `<div class="scene-art art-${kind}" aria-hidden="true"><svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="1.5">${shapes[kind] || shapes.rings}</svg></div>`;
  }
  // Each composition has its own reading order and visual structure.
  const pages = {
    brief: () => `${mast}<div class="brief-top">${title}${name}${intro}</div>${art("orbit")}<div class="brief-actions">${actions}</div>${contacts}${highlights}`,
    journal: () => `${mast}<article class="journal-lead"><p class="issue-number">01 / Journal</p>${title}${name}<div class="journal-rule"></div>${intro}</article>${art("frame")}${highlights}${contacts}<aside>${actions}</aside>`,
    botanical: () => `<div class="botanical-visual">${art("leaf")}</div><div class="botanical-title">${title}${name}${intro}${actions}</div><div class="botanical-bottom">${contacts}${highlights}</div>`,
    gallery: () => `<div class="gallery-wall">${art("prism")}<div>${title}${name}</div></div><div class="gallery-strip">${numbered}${preview}</div><div class="gallery-end">${contacts}${actions}</div>`,
    console: () => `<div class="console-bar"><span>● ● ●</span><span>${e(item.kicker)}</span></div><div class="console-screen">${art("grid")}<div>${title}${name}${intro}</div></div><div class="console-commands">${actions}${numbered}</div>${preview}<div class="console-data">${contacts}</div>`,
    route: () => `${mast}<div class="route-hero">${art("waves")}<div>${title}${name}${intro}</div></div><div class="route-stops"><section><b>01</b>${actions}</section><section><b>02</b>${highlights}</section><section><b>03</b>${contacts}</section></div>`,
    bulletin: () => `<div class="bulletin-band">Bulletin <span>●</span> ${e(item.kicker)}</div><div class="bulletin-head">${title}${art("rays")}</div><div class="bulletin-deck">${name}${intro}</div>${actions}<div class="bulletin-columns">${contacts}${highlights}</div>`,
    lab: () => `<div class="lab-header">${mast}${actions}</div><div class="lab-workbench"><div class="lab-canvas">${art("facets")}${title}${name}</div><div class="lab-tools">${numbered}${preview}</div></div><div class="lab-footer">${contacts}</div>`,
    archive: () => `<aside class="archive-spine">Archive <span> / </span> ${e(item.kicker)}</aside><div class="archive-page"><div class="archive-front">${title}${name}${intro}</div>${art("arches")}<div class="archive-index">${numbered}${preview}</div>${contacts}${actions}</div>`,
    split: () => `<div class="split-left">${art("horizon")}${title}${name}${actions}</div><div class="split-right">${intro}${contacts}${highlights}</div>`,
    mono: () => `<div class="mono-header">${name}<span>Profile / 01</span></div><div class="mono-title">${title}</div><div class="mono-line"></div><div class="mono-info">${intro}${actions}</div>${contacts}${highlights}`,
    mosaic: () => `<div class="mosaic-grid"><div class="mosaic-title">${title}${name}</div>${art("mosaic")}<div class="mosaic-actions">${actions}</div><div class="mosaic-preview">${highlights}</div><div class="mosaic-contact">${contacts}</div></div>`,
    ledger: () => `${mast}<div class="ledger-heading">${title}${name}</div><div class="ledger-rows"><section><b>01</b><div>${intro}${actions}</div></section><section><b>02</b>${contacts}</section><section><b>03</b>${highlights}</section></div>`,
    postcard: () => `<article class="postcard-face"><div>${title}${name}${intro}</div>${art("stamp")}</article><div class="postcard-back"><div>${contacts}</div><div>${actions}${highlights}</div></div>`,
    focus: () => `<div class="focus-ring">${art("focus")}</div><div class="focus-title">${title}${name}</div><div class="focus-actions">${actions}</div><div class="focus-details">${contacts}${highlights}</div>`
  };
  return `<div class="scene scene-${item.layout}" data-motion="${item.motion}">${pages[item.layout]()}</div>`;
};
