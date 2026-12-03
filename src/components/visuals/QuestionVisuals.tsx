import { useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useInViewOnce } from "@/hooks/useInViewOnce";
// The Highlands Dark Bronze standing seam job (projects.ts heroImage), imported
// directly so pages using these visuals don't pull in the whole projects file.
import highlandsSeamPhoto from "@/assets/gallery/metal-005.webp?w=800&quality=70&format=webp";

/**
 * December 2026 core update guide §5–6: one code-built visual per question
 * page. Inline SVG or HTML so the words stay readable to Google and screen
 * readers; a <title> on every SVG; fixed aspect ratios (no layout shift);
 * animation is CSS only, plays once in view, and is off for reduced motion
 * and in the prerendered HTML (see useInViewOnce). Every number is one the
 * page or the site's cost and lifespan tables already publish.
 */

const C = {
  green: "hsl(158 38% 30%)",
  greenDark: "hsl(158 38% 18%)",
  gold: "hsl(38 85% 46%)",
  grey: "hsl(210 14% 80%)",
  slate: "hsl(210 12% 46%)",
  charcoal: "hsl(210 25% 18%)",
  blue: "hsl(205 65% 42%)",
  red: "hsl(355 62% 46%)",
  tan: "hsl(35 55% 68%)",
  insulation: "hsl(45 75% 82%)",
  drywall: "hsl(210 18% 84%)",
};

const Figure = ({ id, title, children, caption, className = "" }: { id: string; title: string; children: ReactNode; caption?: ReactNode; className?: string }) => (
  <figure className={`qv ${className}`} aria-labelledby={`${id}-cap`} data-qv={id}>
    <p className="qv-title">{title}</p>
    {children}
    {caption && <figcaption id={`${id}-cap`} className="qv-caption">{caption}</figcaption>}
  </figure>
);

const Legend = ({ items }: { items: { color: string; label: ReactNode }[] }) => (
  <ul className="qv-legend">
    {items.map((it, i) => (
      <li key={i}>
        <span className="qv-swatch" style={{ background: it.color }} aria-hidden="true" />
        <span>{it.label}</span>
      </li>
    ))}
  </ul>
);

/* 1 · /blog/roof-sheathing-thickness — the roof, layer by layer (no animation). */
export const RoofLayersVisual = () => (
  <Figure id="qv-layers" title="The roof, layer by layer" caption="Cross-section of a roof deck. Rafters or trusses sit 16 or 24 inches apart; the wider the spacing, the thicker the sheathing has to be.">
    <svg viewBox="0 0 600 190" className="qv-svg" role="img" aria-labelledby="qv-layers-t">
      <title id="qv-layers-t">Roof cross-section: shingles or metal on top, then underlayment, then the sheathing deck, resting on rafters 16 or 24 inches apart</title>
      <rect x="20" y="20" width="560" height="16" rx="2" fill={C.slate} />
      <rect x="20" y="36" width="560" height="7" fill={C.charcoal} />
      <rect x="20" y="43" width="560" height="26" fill={C.tan} />
      {[60, 260, 460].map((x) => (
        <rect key={x} x={x} y="69" width="24" height="86" fill={C.grey} />
      ))}
      <line x1="72" y1="172" x2="272" y2="172" stroke={C.charcoal} strokeWidth="2" markerStart="url(#qv-arr)" markerEnd="url(#qv-arr)" />
      <text x="172" y="166" textAnchor="middle" fontSize="15" fill={C.charcoal}>16" or 24"</text>
      <defs>
        <marker id="qv-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={C.charcoal} />
        </marker>
      </defs>
    </svg>
    <Legend
      items={[
        { color: C.slate, label: "Shingles or metal" },
        { color: C.charcoal, label: "Underlayment" },
        { color: C.tan, label: <>Sheathing (the deck): 3/8" to 7/16" code minimum, thicker recommended</> },
        { color: C.grey, label: <>Rafters or trusses, 16" or 24" apart</> },
      ]}
    />
  </Figure>
);

/* 2 · /blog/class-4-shingles-cost — standard vs Class 4 on a 25-square roof. */
export const Class4BarsVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  return (
    <Figure id="qv-class4" title="Standard vs Class 4 on a 25-square roof" caption="One square is 100 sq ft. Bar lengths are illustrative; your standard-shingle price comes in a written estimate after we measure.">
      <div ref={ref} className={`qv-bars ${animClass}`}>
        <div className="qv-row">
          <span className="qv-row-label">Standard dimensional shingles</span>
          <div className="qv-track">
            <span className="qv-bar" style={{ left: 0, width: "73%", background: C.slate }} />
          </div>
          <span className="qv-row-value">Written estimate</span>
        </div>
        <div className="qv-row">
          <span className="qv-row-label">Class 4 impact-resistant</span>
          <div className="qv-track">
            <span className="qv-bar qv-static" style={{ left: 0, width: "73%", background: C.green }} />
            <span className="qv-bar qv-grow" style={{ left: "73%", width: "27%", background: C.gold }} />
          </div>
          <span className="qv-row-value"><strong>$11,250–$18,750</strong></span>
        </div>
        <p className="qv-gap"><span className="qv-swatch" style={{ background: C.gold }} aria-hidden="true" /> The gap: about <strong>$2,500–$5,000</strong> more, nearly all of it material</p>
      </div>
    </Figure>
  );
};

/* 3 · /roofing-cost-western-nc — installed price ranges per square. */
const COST_ROWS = [
  { label: "Class 4 shingles", low: 450, high: 750, color: C.gold },
  { label: "Exposed-fastener metal", low: 650, high: 1100, color: C.green },
  { label: "Metal shingles", low: 1000, high: 1700, color: C.green },
  { label: "Standing seam", low: 1300, high: 2100, color: C.greenDark },
];
const COST_MAX = 2200;
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
export const CostRangesVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  return (
    <Figure id="qv-cost" title="Installed price per square (100 sq ft)" caption="Ranges from the table on this page, not quotes. Dimensional shingles and Brava synthetic are priced in writing after we measure.">
      <div ref={ref} className={`qv-bars ${animClass}`}>
        <div className="qv-axis" aria-hidden="true"><span>$0</span><span>$2,200 per square</span></div>
        {COST_ROWS.map((r, i) => (
          <div className="qv-row" key={r.label}>
            <span className="qv-row-label">{r.label}</span>
            <div className="qv-track">
              <span
                className="qv-bar qv-grow"
                style={{ left: `${(r.low / COST_MAX) * 100}%`, width: `${((r.high - r.low) / COST_MAX) * 100}%`, background: r.color, transitionDelay: `${i * 120}ms`, "--qv-dur": "700ms" } as CSSProperties}
              />
            </div>
            <span className="qv-row-value">{usd(r.low)}–{usd(r.high)}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
};

/* 4 · /blog/roof-lifespan-mountain-home-wnc — maker rating vs what we see in WNC. */
const LIFE_ROWS = [
  { label: "Dimensional shingles", maker: 30, low: 18, high: 25, text: "18–25 yrs" },
  { label: "Class 4 shingles", maker: 50, low: 22, high: 32, text: "22–32 yrs" },
  { label: "Exposed-fastener metal", maker: 40, low: 25, high: 35, text: "25–35 yrs" },
  { label: "Standing seam metal", maker: 50, low: 40, high: 50, text: "40+ yrs" },
  { label: "Synthetic shake / slate", maker: 50, low: 40, high: 50, text: "40–50 yrs" },
];
const LIFE_MAX = 60;
export const LifespanVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  return (
    <Figure id="qv-life" title="Maker rating vs what we see in Western NC" caption="Built from the lifespan table in this article. Grey: the top of the manufacturer's rating. Green: the typical life we see on mountain homes.">
      <div ref={ref} className={`qv-bars qv-bars-pair ${animClass}`}>
        <div className="qv-axis" aria-hidden="true"><span>0</span><span>60 years</span></div>
        {LIFE_ROWS.map((r, i) => (
          <div className="qv-row" key={r.label}>
            <span className="qv-row-label">{r.label}</span>
            <div className="qv-track qv-track-pair">
              <span className="qv-bar qv-bar-thin" style={{ left: 0, width: `${(r.maker / LIFE_MAX) * 100}%`, background: C.grey }} />
              <span
                className="qv-bar qv-bar-thin qv-bar-low qv-grow"
                style={{ left: `${(r.low / LIFE_MAX) * 100}%`, width: `${((r.high - r.low) / LIFE_MAX) * 100}%`, background: C.green, transitionDelay: `${i * 80}ms` }}
              />
            </div>
            <span className="qv-row-value">{r.text}</span>
          </div>
        ))}
        <Legend items={[{ color: C.grey, label: "Manufacturer rating (top of range)" }, { color: C.green, label: "Typical life we see in WNC" }]} />
      </div>
    </Figure>
  );
};

/* 5 · /blog/roof-replacement-tax-deductible — four paths (no animation). */
const TAX_PATHS = [
  { head: "Home you live in", body: "Not deductible now. Adds to cost basis: can lower tax when you sell.", tone: "qv-card-green" },
  { head: "Rental property", body: "Capitalized and depreciated over time. Repairs may differ: ask a pro.", tone: "qv-card-blue" },
  { head: "Home office / business", body: "Business-use share may be depreciated. Depends on your situation.", tone: "qv-card-gold" },
  { head: "Storm / disaster", body: "Federally declared disaster losses may qualify. Keep photos and receipts.", tone: "qv-card-red" },
];
export const TaxPathsVisual = () => (
  <Figure id="qv-tax" title="Four paths" caption="General information, not tax advice.">
    <p className="qv-root">Whose roof is it?</p>
    <ul className="qv-cards">
      {TAX_PATHS.map((p) => (
        <li key={p.head} className={`qv-card ${p.tone}`}>
          <p className="qv-card-head">{p.head}</p>
          <p>{p.body}</p>
        </li>
      ))}
    </ul>
  </Figure>
);

/* 6 · /blog/standing-seam-vs-exposed-fastener — the two profiles in cross-section. */
const HIGHLANDS_SEAM_SLUG = "standing-seam-metal-dark-bronze-highlands";
export const SeamProfilesVisual = () => {
  const [show, setShow] = useState(false);
  return (
    <Figure id="qv-seam" title="The two profiles in cross-section" caption="Technical line drawing, not a picture of a house.">
      <div className={`qv-grid2 ${show ? "qv-show-fasteners" : ""}`}>
        <div>
          <p className="qv-sub" style={{ color: C.greenDark }}>Standing seam</p>
          <svg viewBox="0 0 320 110" className="qv-svg" role="img" aria-labelledby="qv-ss-t">
            <title id="qv-ss-t">Standing seam: flat panels with raised seams; the clips and fasteners are hidden inside each seam</title>
            <rect x="10" y="78" width="300" height="10" fill={C.grey} />
            <path d="M10 76 H70 V40 H82 V76 H170 V40 H182 V76 H270 V40 H282 V76 H310" fill="none" stroke={C.greenDark} strokeWidth="4" />
            {[76, 176, 276].map((x) => (
              <rect key={x} className="qv-clip" x={x - 2} y="54" width="5" height="22" fill={C.gold} />
            ))}
          </svg>
          <p className="qv-note">Deck and underlayment. Clips and fasteners hidden inside the seam: no holes in the weather surface.</p>
        </div>
        <div>
          <p className="qv-sub" style={{ color: C.red }}>Exposed fastener</p>
          <svg viewBox="0 0 320 110" className="qv-svg" role="img" aria-labelledby="qv-ef-t">
            <title id="qv-ef-t">Exposed fastener: ribbed panels screwed through the face; every screw and washer is on the weather surface</title>
            <rect x="10" y="78" width="300" height="10" fill={C.grey} />
            <path d="M10 76 H40 L55 46 L70 76 H110 L125 46 L140 76 H180 L195 46 L210 76 H250 L265 46 L280 76 H310" fill="none" stroke={C.slate} strokeWidth="4" />
            {[90, 160, 230, 296].map((x) => (
              <circle key={x} className="qv-screw" cx={x} cy="72" r="6" fill={C.red} />
            ))}
          </svg>
          <p className="qv-note">Deck or purlins. Screws go through the panel face: washers age and need maintenance.</p>
        </div>
      </div>
      <button type="button" className="qv-toggle" aria-pressed={show} onClick={() => setShow((s) => !s)}>
        {show ? "Hide the fasteners" : "Show the fasteners"}
      </button>
      <Link to={`/projects/${HIGHLANDS_SEAM_SLUG}`} className="qv-photo">
        <img src={highlandsSeamPhoto} alt="Dark Bronze standing seam metal roof Highlander installed on a Highlands, NC home" width={800} height={598} loading="lazy" decoding="async" />
        <span>Our Dark Bronze standing seam job in Highlands, NC</span>
      </Link>
    </Figure>
  );
};

/* 7 · /blog/hip-roof-vs-gable-roof — the two shapes, with wind. */
export const HipGableVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  const wind = (x: number, ys: number[]) =>
    ys.map((y) => <line key={y} className="qv-wind" x1={x} y1={y} x2={x + 26} y2={y} stroke={C.blue} strokeWidth="3" strokeLinecap="round" />);
  return (
    <Figure id="qv-hipgable" title="The two shapes, with wind" caption="Schematic line drawings, not illustrated houses.">
      <div ref={ref} className={`qv-grid2 ${animClass}`}>
        <div>
          <p className="qv-sub" style={{ color: C.greenDark }}>Hip</p>
          <svg viewBox="0 0 320 120" className="qv-svg" role="img" aria-labelledby="qv-hip-t">
            <title id="qv-hip-t">Hip roof: all four sides slope, so wind slides over the roof</title>
            {wind(8, [62, 76])}
            <path d="M60 104 L120 44 H220 L280 104 Z" fill="hsl(158 30% 92%)" stroke={C.greenDark} strokeWidth="3" />
          </svg>
          <p className="qv-note">All four sides slope: wind slides over.</p>
        </div>
        <div>
          <p className="qv-sub" style={{ color: C.red }}>Gable</p>
          <svg viewBox="0 0 320 120" className="qv-svg" role="img" aria-labelledby="qv-gable-t">
            <title id="qv-gable-t">Gable roof: a flat triangular end wall faces the wind</title>
            {wind(8, [50, 64, 78])}
            <path d="M60 104 V58 L170 22 L280 58 V104 Z" fill="hsl(210 20% 94%)" stroke={C.slate} strokeWidth="3" />
            <line x1="60" y1="58" x2="280" y2="58" stroke={C.slate} strokeWidth="1.5" />
          </svg>
          <p className="qv-note">Flat gable end catches wind; more attic room.</p>
        </div>
      </div>
    </Figure>
  );
};

/* 9 · /blog/metal-roof-noise — the layers between the rain and the bedroom. */
const NOISE_LAYERS = [
  { label: "Metal panel", color: C.slate, h: 12 },
  { label: "Underlayment", color: C.charcoal, h: 6 },
  { label: "Solid deck (plywood / OSB)", color: C.tan, h: 16 },
  { label: "Attic insulation", color: C.insulation, h: 36 },
  { label: "Ceiling drywall", color: C.drywall, h: 10 },
];
export const NoiseLayersVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  let y = 34;
  return (
    <Figure id="qv-noise" title="The layers between the rain and the bedroom" caption="Each layer under the panel absorbs part of the sound of rain. Open framing with nothing under the metal is what makes a barn roof loud.">
      <div ref={ref} className={animClass}>
        <svg viewBox="0 0 600 120" className="qv-svg" role="img" aria-labelledby="qv-noise-t">
          <title id="qv-noise-t">A metal roof assembly from the top: metal panel, underlayment, solid deck, attic insulation and the ceiling drywall</title>
          {[90, 210, 330, 450].map((x, i) => (
            <path key={x} className="qv-drop" style={{ animationDelay: `${i * 150}ms` }} d={`M${x} 6 L${x + 6} 18 A7 7 0 1 1 ${x - 6} 18 Z`} fill={C.blue} />
          ))}
          {NOISE_LAYERS.map((l) => {
            const r = <rect key={l.label} x="20" y={y} width="560" height={l.h} fill={l.color} />;
            y += l.h;
            return r;
          })}
        </svg>
      </div>
      <Legend items={NOISE_LAYERS.map((l) => ({ color: l.color, label: l.label }))} />
    </Figure>
  );
};

/* 10 · /blog/lightning-and-metal-roofs — the strike goes to the tallest point (no animation). */
export const LightningRidgeVisual = () => (
  <Figure id="qv-lightning" title="Lightning picks the tallest point" caption="Side view of a ridgeline. The strike goes to the tall tree, the highest and most isolated point, not to the metal roof below it.">
    <svg viewBox="0 0 600 220" className="qv-svg" role="img" aria-labelledby="qv-lightning-t">
      <title id="qv-lightning-t">A ridgeline with a tall tree and a metal-roofed house below it; the lightning bolt strikes the top of the tree</title>
      <path d="M0 200 C120 170 200 110 300 100 C400 92 480 140 600 170 V220 H0 Z" fill="hsl(158 20% 92%)" stroke={C.greenDark} strokeWidth="2" />
      <line x1="300" y1="100" x2="300" y2="40" stroke={C.charcoal} strokeWidth="4" />
      <path d="M300 30 L276 80 H324 Z M300 50 L270 110 H330 Z" fill="hsl(158 30% 40%)" />
      <path d="M392 128 V104 L424 84 L456 104 V140 Z" fill="#fff" stroke={C.charcoal} strokeWidth="2" />
      <path d="M386 106 L424 80 L462 106" fill="none" stroke={C.slate} strokeWidth="5" />
      <path d="M262 0 L292 0 L280 14 L300 14 L272 34 L282 34 L300 30" fill="none" stroke={C.gold} strokeWidth="4" strokeLinejoin="round" />
      <text x="230" y="64" textAnchor="end" fontSize="15" fill={C.charcoal}>Tallest point</text>
      <text x="470" y="78" fontSize="15" fill={C.charcoal}>Metal roof</text>
    </svg>
  </Figure>
);

/* 11 · /blog/drip-edge-vs-gutter-apron — two eave sections with the water path. */
export const EaveFlashingVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  const dripPath = "M40 22 L200 70 L214 78 L220 92 L226 150";
  const apronPath = "M40 22 L200 70 L220 80 L236 108 L250 126";
  return (
    <Figure id="qv-eave" title="Where the water goes at the eave" caption="Cross-sections at the eave. The dashed line is the water path.">
      <div ref={ref} className={`qv-grid2 ${animClass}`}>
        <div>
          <p className="qv-sub" style={{ color: C.red }}>Drip edge only</p>
          <svg viewBox="0 0 320 170" className="qv-svg" role="img" aria-labelledby="qv-drip-t">
            <title id="qv-drip-t">Drip edge only: water can run back down behind the edge and wet the fascia</title>
            <path d="M30 14 L210 68" stroke={C.charcoal} strokeWidth="6" />
            <path d="M30 24 L210 78" stroke={C.slate} strokeWidth="8" />
            <rect x="212" y="80" width="16" height="84" fill={C.grey} />
            <path d="M196 66 L222 74 V96" fill="none" stroke={C.gold} strokeWidth="4" />
            <path d={dripPath} fill="none" stroke={C.blue} strokeWidth="2" strokeDasharray="5 5" />
            <circle className="qv-droplet" r="5" fill={C.blue} style={{ offsetPath: `path("${dripPath}")` }} />
          </svg>
          <p className="qv-note">Water can run back down the fascia.</p>
        </div>
        <div>
          <p className="qv-sub" style={{ color: C.greenDark }}>Gutter apron + gutter</p>
          <svg viewBox="0 0 320 170" className="qv-svg" role="img" aria-labelledby="qv-apron-t">
            <title id="qv-apron-t">Gutter apron: the flashing bends down into the gutter, so water lands in the gutter instead of the gap</title>
            <path d="M30 14 L210 68" stroke={C.charcoal} strokeWidth="6" />
            <path d="M30 24 L210 78" stroke={C.slate} strokeWidth="8" />
            <rect x="200" y="82" width="16" height="82" fill={C.grey} />
            <path d="M192 64 L222 74 L238 104" fill="none" stroke={C.green} strokeWidth="4" />
            <path d="M222 92 V136 Q222 146 236 146 H270 Q282 146 282 132 V92" fill="none" stroke={C.charcoal} strokeWidth="3" />
            <path d={apronPath} fill="none" stroke={C.blue} strokeWidth="2" strokeDasharray="5 5" />
            <circle className="qv-droplet" r="5" fill={C.blue} style={{ offsetPath: `path("${apronPath}")` }} />
          </svg>
          <p className="qv-note">The apron carries water past the gap into the gutter.</p>
        </div>
      </div>
    </Figure>
  );
};

/* Extra · /blog/roof-insurance-claim-process — printable 6-step checklist. */
const CLAIM_STEPS = [
  { h: "Photograph", t: "From the ground: every slope wide, then close-ups of shingles, gutters, vents and ceiling stains." },
  { h: "Date", t: "Write down the storm date and keep the photos date-stamped." },
  { h: "Protect", t: "Cover openings and catch leaks inside, only where it is safe to do so." },
  { h: "Call insurer", t: "Report the claim before any permanent repair." },
  { h: "Inspection report", t: "Get a written report from a local, licensed roofer." },
  { h: "Keep receipts", t: "Tarps and emergency repairs: keep every receipt with the claim." },
];
export const CLAIM_CHECKLIST_PDF = "/downloads/roof-damage-checklist.pdf";
export const ClaimChecklistVisual = () => {
  const { ref, animClass } = useInViewOnce<HTMLDivElement>();
  return (
    <Figure id="qv-claim" title="Roof damage checklist" caption="Save it or print it before storm season.">
      <div ref={ref} className={animClass}>
        <ol className="qv-steps">
          {CLAIM_STEPS.map((s, i) => (
            <li key={s.h} style={{ "--qv-i": i } as CSSProperties}>
              <span className="qv-tick" aria-hidden="true">✓</span>
              <span><strong>{i + 1}. {s.h}.</strong> {s.t}</span>
            </li>
          ))}
        </ol>
      </div>
      <a className="qv-download" href={CLAIM_CHECKLIST_PDF} download>Download the checklist (PDF)</a>
    </Figure>
  );
};

/* 8 · /blog/shingle-blistering — the two patterns (a diagram, not a photo). */
const HAIL_HITS = [[38, 30], [112, 22], [176, 58], [64, 84], [150, 104], [228, 36], [250, 92], [96, 130], [204, 140], [30, 120]];
const BLISTERS = Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => [30 + c * 42 + (r % 2) * 18, 30 + r * 34])).flat();
export const HailBlisterVisual = () => (
  <Figure id="qv-hail" title="Hail hits vs blisters: the pattern tells them apart" caption="Diagram of the two patterns, not a photo. Hail marks are random and match a storm date; blisters repeat across the sunniest slope and build up over months.">
    <div className="qv-grid2">
      <div>
        <p className="qv-sub" style={{ color: C.blue }}>Hail</p>
        <svg viewBox="0 0 280 170" className="qv-svg" role="img" aria-labelledby="qv-hail-t">
          <title id="qv-hail-t">Hail: dark impact marks scattered at random across the roof slope, with a dent in the gutter</title>
          <rect x="10" y="10" width="260" height="140" rx="3" fill={C.grey} />
          {HAIL_HITS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={C.charcoal} />)}
          <rect x="10" y="150" width="260" height="12" fill={C.slate} />
          <path d="M150 150 q8 7 16 0" fill={C.grey} />
        </svg>
        <p className="qv-note">Random dark spots where granules were knocked off, on every slope, often with dented vents and gutters.</p>
      </div>
      <div>
        <p className="qv-sub" style={{ color: C.gold }}>Blistering</p>
        <svg viewBox="0 0 280 170" className="qv-svg" role="img" aria-labelledby="qv-blister-t">
          <title id="qv-blister-t">Blistering: small raised bumps repeating evenly across the sunny slope</title>
          <rect x="10" y="10" width="260" height="140" rx="3" fill={C.grey} />
          {BLISTERS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={C.tan} stroke={C.slate} strokeWidth="1.5" />)}
        </svg>
        <p className="qv-note">Raised bumps in a repeating pattern on the sunniest slopes, usually from heat and poor attic ventilation.</p>
      </div>
    </div>
  </Figure>
);

/** Blog slug → its visual (guide summary table, §6). Shingle blistering uses a pattern diagram until Robert's real photos arrive. */
export const BLOG_VISUALS: Record<string, () => JSX.Element> = {
  "roof-sheathing-thickness": RoofLayersVisual,
  "class-4-shingles-cost": Class4BarsVisual,
  "roof-lifespan-mountain-home-wnc": LifespanVisual,
  "roof-replacement-tax-deductible": TaxPathsVisual,
  "standing-seam-vs-exposed-fastener": SeamProfilesVisual,
  "hip-roof-vs-gable-roof": HipGableVisual,
  "shingle-blistering": HailBlisterVisual,
  "metal-roof-noise": NoiseLayersVisual,
  "lightning-and-metal-roofs": LightningRidgeVisual,
  "drip-edge-vs-gutter-apron": EaveFlashingVisual,
  "roof-insurance-claim-process": ClaimChecklistVisual,
};
