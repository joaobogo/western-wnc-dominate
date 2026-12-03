import { screenedPorchGuide as g } from "@/content/construction/screened-porches";

const TermList = ({ items }: { items: { term: string; text: string }[] }) => (
  <dl className="mt-5 space-y-4">
    {items.map((it) => (
      <div key={it.term}>
        <dt className="font-heading font-semibold text-foreground">{it.term}</dt>
        <dd className="mt-1 font-body text-body leading-relaxed text-foreground/85">{it.text}</dd>
      </div>
    ))}
  </dl>
);

/**
 * /construction/screened-porches, December 2026 guide: sections added to a
 * thin page (cost drivers, comparison, mountain details, permits, timeline).
 * Words live in src/content/construction/screened-porches.ts.
 */
const ScreenedPorchGuide = () => (
  <>
    <section className="section-padding bg-background" aria-labelledby="porch-cost-drivers">
      <div className="container-tight max-w-3xl">
        <h2 id="porch-cost-drivers" className="section-heading">{g.costDrivers.heading}</h2>
        <p className="mt-5 font-body text-body leading-relaxed text-foreground/85">{g.costDrivers.intro}</p>
        <TermList items={g.costDrivers.items} />
        <p className="mt-5 font-body text-body leading-relaxed text-foreground/85">{g.costDrivers.outro}</p>
      </div>
    </section>

    <section className="section-padding bg-secondary" aria-labelledby="porch-compare">
      <div className="container-tight max-w-4xl">
        <h2 id="porch-compare" className="section-heading">{g.comparison.heading}</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border border-border bg-background text-left font-body text-sm md:text-base">
            <thead className="bg-muted/40">
              <tr>
                {g.comparison.columns.map((c, i) => (
                  <th key={i} scope="col" className="p-3 font-bold text-foreground">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {g.comparison.rows.map(([head, ...cells]) => (
                <tr key={head} className="border-t border-border">
                  <th scope="row" className="p-3 font-semibold text-foreground">{head}</th>
                  {cells.map((cell, i) => (
                    <td key={i} className="p-3 text-foreground/85">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 font-body text-body leading-relaxed text-foreground/85">{g.comparison.note}</p>
      </div>
    </section>

    <section className="section-padding bg-background" aria-labelledby="porch-mountains">
      <div className="container-tight max-w-3xl">
        <h2 id="porch-mountains" className="section-heading">{g.mountains.heading}</h2>
        <TermList items={g.mountains.items} />
      </div>
    </section>

    <section className="section-padding bg-secondary" aria-labelledby="porch-permits">
      <div className="container-tight max-w-3xl">
        <h2 id="porch-permits" className="section-heading">{g.permits.heading}</h2>
        <p className="mt-5 font-body text-body leading-relaxed text-foreground/85">{g.permits.intro}</p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 font-body text-body leading-relaxed text-foreground/85">
          {g.permits.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <p className="mt-4 font-body text-body leading-relaxed text-foreground/85">{g.permits.outro}</p>
      </div>
    </section>

    <section className="section-padding bg-background" aria-labelledby="porch-timeline">
      <div className="container-tight max-w-3xl">
        <h2 id="porch-timeline" className="section-heading">{g.timeline.heading}</h2>
        <ol className="qv-timeline mt-6">
          {g.timeline.steps.map((s) => (
            <li key={s.when}><strong>{s.when}</strong>{s.what}</li>
          ))}
        </ol>
        <p className="mt-4 font-body text-body leading-relaxed text-foreground/85">{g.timeline.note}</p>
      </div>
    </section>
  </>
);

export default ScreenedPorchGuide;
