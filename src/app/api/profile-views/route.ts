// Glass-style "profile views" badge for the GitHub profile README.
// Each load of the image counts one view (via a free counter), then the number
// is drawn into a self-contained SVG so the badge can match the portfolio style.

export const dynamic = "force-dynamic";

const COUNTER_KEY = process.env.PROFILE_VIEWS_KEY ?? "ayush277.profile-views";

async function bumpCount(): Promise<number | null> {
  try {
    const res = await fetch(
      `https://visitor-badge.laobi.icu/badge?page_id=${encodeURIComponent(COUNTER_KEY)}`,
      { cache: "no-store", signal: AbortSignal.timeout(4000) }
    );
    if (!res.ok) return null;
    const svg = await res.text();
    const match = [...svg.matchAll(/>(\d[\d,]*)</g)].pop();
    return match ? Number(match[1].replace(/,/g, "")) : null;
  } catch {
    return null;
  }
}

function badge(count: number | null) {
  const text = count === null ? "–" : count.toLocaleString("en-US");
  const numW = text.length * 7.4 + 4;
  const w = Math.ceil(30 + 78 + 14 + numW + 26);
  const sepX = 30 + 78 + 7;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="30" viewBox="0 0 ${w} 30" role="img" aria-label="Profile views: ${text}">
<style>
.box{fill:#09090b;stroke:#ffffff;stroke-opacity:.14}
.lbl{fill:#a1a1aa}
.num{fill:#fafafa}
.eye{stroke:#a1a1aa}
.sep{stroke:#ffffff;stroke-opacity:.18}
.ring{animation:pulse 2.4s ease-out infinite}
@keyframes pulse{0%{r:3;opacity:.7}100%{r:7;opacity:0}}
@media (prefers-color-scheme: light){
.box{fill:#fafafa;stroke:#000000;stroke-opacity:.12}
.lbl{fill:#71717a}
.num{fill:#18181b}
.eye{stroke:#71717a}
.sep{stroke:#000000;stroke-opacity:.18}
}
@media (prefers-reduced-motion: reduce){.ring{animation:none;opacity:0}}
text{font-family:Geist,-apple-system,'SF Pro Text','Segoe UI',Helvetica,Arial,sans-serif}
</style>
<rect class="box" x=".5" y=".5" width="${w - 1}" height="29" rx="6"/>
<g transform="translate(9 8)" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="eye">
<path d="M1 7s2.4-5 6-5 6 5 6 5-2.4 5-6 5-6-5-6-5z"/><circle cx="7" cy="7" r="1.8"/>
</g>
<text class="lbl" x="30" y="19" font-size="11.5" font-weight="500">Profile views</text>
<line class="sep" x1="${sepX}" y1="8" x2="${sepX}" y2="22" stroke-dasharray="1 2"/>
<text class="num" x="${sepX + 8}" y="19.2" font-size="12" font-weight="700">${text}</text>
<circle cx="${w - 12}" cy="15" r="3" fill="#10b981"/>
<circle class="ring" cx="${w - 12}" cy="15" r="3" fill="none" stroke="#10b981" stroke-width="1.2"/>
</svg>`;
}

export async function GET() {
  const count = await bumpCount();
  return new Response(badge(count), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "no-cache, no-store, max-age=0, must-revalidate",
    },
  });
}
