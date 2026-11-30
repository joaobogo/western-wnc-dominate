import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import type { CityPageCopy } from "@/data/city-page-copy";

/**
 * Proof block for the four hand-written city pages (SEO handoff, 30 Nov 2026).
 * Documented projects only; a job from another town carries its "Nearby —"
 * label so no page implies work happened somewhere it didn't.
 */
const CityProofList = ({ heading, items, review }: { heading: string; items: CityPageCopy["proof"]; review?: CityPageCopy["review"] }) => (
  <section className="container-rhythm max-w-7xl pt-8 md:pt-12" aria-label={heading}>
    <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground mb-5">{heading}</h2>
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="flex flex-col border border-border bg-card p-6">
          {item.nearby && (
            <span className="eyebrow mb-2 block text-muted-foreground" data-nearby-label>
              {item.nearby}
            </span>
          )}
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{item.title}</h3>
          <p className="font-body text-body-sm text-muted-foreground leading-relaxed mb-4">{item.text}</p>
          {item.href && (
            <Link to={item.href} className="mt-auto inline-flex items-center gap-1.5 font-heading font-bold text-body-xs uppercase tracking-widest text-primary">
              See the project <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </li>
      ))}
    </ul>
    {review && (
      <figure className="mt-6 border-l-2 border-[hsl(var(--highland-gold))] bg-secondary/40 p-6">
        <Quote className="w-5 h-5 text-[hsl(var(--gold-ink))] mb-2" aria-hidden="true" />
        <blockquote className="font-body text-body text-foreground leading-relaxed">“{review.quote}”</blockquote>
        <figcaption className="mt-3 font-body text-body-sm text-muted-foreground">
          {review.author} · {review.source}
        </figcaption>
      </figure>
    )}
  </section>
);

export default CityProofList;
