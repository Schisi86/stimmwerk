/* Small hand-drawn flags, 3:2, drawn in a 30x20 box. Simplified where a full coat of arms would be mud at 18 px. */
(function () {
  function star(cx, cy, r, rot = -90, inner = 0.382) {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * inner : r, a = (rot + i * 36) * Math.PI / 180;
      d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(2) + "," + (cy + rr * Math.sin(a)).toFixed(2);
    }
    return d + "Z";
  }
  const h3 = (a, b, c) => `<rect width="30" height="20" fill="${b}"/><rect width="30" height="6.67" fill="${a}"/><rect y="13.33" width="30" height="6.67" fill="${c}"/>`;
  const v3 = (a, b, c) => `<rect width="30" height="20" fill="${b}"/><rect width="10" height="20" fill="${a}"/><rect x="20" width="10" height="20" fill="${c}"/>`;
  const h2 = (a, b) => `<rect width="30" height="20" fill="${b}"/><rect width="30" height="10" fill="${a}"/>`;
  // Korean trigram: three bars, broken (0) or solid (1), centred at (x,y), rotated
  const tri = (x, y, rot, bits) => `<g transform="translate(${x} ${y}) rotate(${rot})" fill="#000">` + bits.map((b, i) =>
    b ? `<rect x="-2.2" y="${-1.6 + i * 1.2}" width="4.4" height="0.75"/>`
      : `<rect x="-2.2" y="${-1.6 + i * 1.2}" width="1.95" height="0.75"/><rect x="0.25" y="${-1.6 + i * 1.2}" width="1.95" height="0.75"/>`).join("") + "</g>";

  const F = {
    gb: `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="gbt"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#gbt)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>`,
    de: h3("#000", "#DD0000", "#FFCE00"),
    fr: v3("#0055A4", "#fff", "#EF4135"),
    it: v3("#009246", "#fff", "#CE2B37"),
    es: `<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/><rect x="7" y="7.6" width="3.2" height="4.4" rx=".6" fill="#AA151B" opacity=".8"/>`,
    br: `<rect width="30" height="20" fill="#009B3A"/><path d="M3,10L15,2.4L27,10L15,17.6Z" fill="#FEDF00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><path d="M10.6,9.1C13.5,8.4 17,8.9 19.4,10.6" stroke="#fff" stroke-width=".7" fill="none"/>`,
    nl: h3("#AE1C28", "#fff", "#21468B"),
    pl: h2("#fff", "#DC143C"),
    ru: h3("#fff", "#0039A6", "#D52B1E"),
    ua: h2("#0057B7", "#FFD700"),
    tr: `<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.25" cy="10" r="4" fill="#E30A17"/><path d="${star(17.2, 10, 1.9, 0)}" fill="#fff"/>`,
    sa: `<rect width="30" height="20" fill="#006C35"/><path d="M8,8.2c1-.8 1.6.6 2.6-.2s1.4.6 2.4-.2 1.6.6 2.6-.2 1.4.6 2.4-.2 1.4.6 2.6-.1" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M8.5,13h12.5l1.2-.6" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/>`,
    in: h3("#FF9933", "#fff", "#138808") + `<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".55"/><circle cx="15" cy="10" r=".55" fill="#000080"/>`,
    bd: `<rect width="30" height="20" fill="#006A4E"/><circle cx="13.5" cy="10" r="6" fill="#F42A41"/>`,
    pk: `<rect width="30" height="20" fill="#01411C"/><rect width="7.5" height="20" fill="#fff"/><circle cx="19" cy="10" r="5.2" fill="#fff"/><circle cx="20.4" cy="8.7" r="4.5" fill="#01411C"/><path d="${star(21.9, 7.4, 1.6, -40)}" fill="#fff"/>`,
    cn: `<rect width="30" height="20" fill="#EE1C25"/><path d="${star(5, 5, 3)}" fill="#FFFF00"/><path d="${star(10, 2, 1, -60)}" fill="#FFFF00"/><path d="${star(12, 4, 1, -80)}" fill="#FFFF00"/><path d="${star(12, 7, 1, -100)}" fill="#FFFF00"/><path d="${star(10, 9, 1, -120)}" fill="#FFFF00"/>`,
    jp: `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>`,
    kr: `<rect width="30" height="20" fill="#fff"/><g transform="rotate(33.7 15 10)"><path d="M10,10a5,5 0 0 1 10,0z" fill="#CD2E3A"/><path d="M10,10a5,5 0 0 0 10,0z" fill="#0047A0"/><circle cx="12.5" cy="10" r="2.5" fill="#CD2E3A"/><circle cx="17.5" cy="10" r="2.5" fill="#0047A0"/></g>` +
      tri(6.4, 4.3, -56.3, [1, 1, 1]) + tri(23.6, 15.7, -56.3, [0, 0, 0]) + tri(23.6, 4.3, 56.3, [0, 1, 0]) + tri(6.4, 15.7, 56.3, [1, 0, 1]),
    id: h2("#CE1126", "#fff"),
    vn: `<rect width="30" height="20" fill="#DA251D"/><path d="${star(15, 10, 6)}" fill="#FFFF00"/>`,
    se: `<rect width="30" height="20" fill="#006AA7"/><rect x="9.4" width="3.2" height="20" fill="#FECC00"/><rect y="8.4" width="30" height="3.2" fill="#FECC00"/>`,
  };
  window.flagSvg = function (code) {
    const body = F[code];
    if (!body) return `<span class="flag flag-none"></span>`;
    const svg = body.startsWith("<svg") ? body : `<svg viewBox="0 0 30 20">${body}</svg>`;
    return `<span class="flag">${svg}</span>`;
  };
  // interface languages (native names come from Intl.DisplayNames) and the flag each is shown with
  window.UI_LANGS = [["en", "gb"], ["de", "de"], ["fr", "fr"], ["es", "es"], ["it", "it"], ["pt", "br"], ["nl", "nl"],
    ["pl", "pl"], ["ru", "ru"], ["uk", "ua"], ["tr", "tr"], ["ar", "sa"], ["hi", "in"], ["bn", "bd"], ["zh", "cn"],
    ["ja", "jp"], ["ko", "kr"], ["id", "id"], ["vi", "vn"], ["sv", "se"]];
  // flag for a spoken/TTS language code
  window.LANG_FLAG = { en: "gb", de: "de", fr: "fr", es: "es", it: "it", pt: "br", nl: "nl", pl: "pl", ru: "ru", uk: "ua",
    tr: "tr", ar: "sa", hi: "in", pa: "in", bn: "bd", ur: "pk", zh: "cn", ja: "jp", ko: "kr", id: "id", vi: "vn", sv: "se" };
})();
