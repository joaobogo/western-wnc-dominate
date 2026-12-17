import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import type { CityPageCopy } from "@/data/city-page-copy";
import type { BusinessLocation } from "@/data/business";
import Section from "@/components/layout/Section";

const ShowroomMap = lazy(() => import("@/components/locations/ShowroomMap"));

const linkClass = "text-primary underline underline-offset-4 hover:no-underline";

/**
 * Site Fix Spec 17 Dec 2026 (HL-03): the money-service sections of a hub
 * city page. One H2 per service, each with a contextual link to its page.
 */
export const CityServiceSections = ({ sections }: { sections: NonNullable<CityPageCopy["hubSections"]> }) => (
  <Section density="default" width="wide">
    <div className="grid gap-12 lg:grid-cols-2">
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} data-hub-section>
          <h2 id={`${s.id}-h`} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4 leading-tight">
            {s.heading}
          </h2>
          {s.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} className="text-base text-muted-foreground leading-relaxed font-body mb-4">
              {p}
            </p>
          ))}
          <p className="font-body text-body">
            {s.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <Link to={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </span>
            ))}
          </p>
        </section>
      ))}
    </div>
  </Section>
);

/** HL-03: the showroom visit section with a lazy, consent-aware map. */
export const CityShowroomSection = ({
  section,
  location,
}: {
  section: NonNullable<CityPageCopy["showroomSection"]>;
  location: BusinessLocation;
}) => (
  <Section density="default" className="bg-secondary/40 border-y border-border/60" width="wide">
    <div className="grid gap-10 lg:grid-cols-2 items-start">
      <div>
        <span className="eyebrow mb-4 block">Showroom</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6 leading-tight">{section.heading}</h2>
        {section.paragraphs.map((p) => (
          <p key={p.slice(0, 32)} className="text-base md:text-lg text-muted-foreground leading-relaxed font-body mb-5">
            {p}
          </p>
        ))}
        <Link to={section.link.href} className="btn btn-secondary">
          <span>{section.link.label}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
      <Suspense fallback={<div className="aspect-[4/3] w-full border border-border bg-card" aria-hidden="true" />}>
        <ShowroomMap location={location} />
      </Suspense>
    </div>
  </Section>
);

/** HL-03: the neighborhoods a hub city page serves, one true line each. */
export const CityNeighborhoods = ({ block }: { block: NonNullable<CityPageCopy["neighborhoods"]> }) => (
  <Section density="default" width="wide">
    <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4 leading-tight">{block.heading}</h2>
    <p className="max-w-3xl text-base text-muted-foreground leading-relaxed font-body mb-8">{block.intro}</p>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {block.items.map((n) => (
        <li key={n.name} className="border border-border bg-card p-5">
          <h3 className="flex items-center gap-2 font-heading font-semibold text-lg text-foreground mb-1.5">
            <MapPin className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
            {n.name}
          </h3>
          <p className="font-body text-body-sm text-muted-foreground leading-relaxed">{n.text}</p>
        </li>
      ))}
    </ul>
  </Section>
);
