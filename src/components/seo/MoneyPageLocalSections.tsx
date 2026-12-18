import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import Section from "@/components/layout/Section";
import { projectDetails } from "@/data/projects";

/**
 * Site Fix Spec 17 Dec 2026 (HL-08): the two sections every page-3 money page
 * gets: "Where we work" (the five strongest town pages) and real project
 * cards. Projects come from src/data/projects.ts only; a page with no
 * documented job of its own kind says so in its heading rather than implying it.
 */
const TOWNS: { slug: string; name: string; note: string }[] = [
  { slug: "franklin-nc", name: "Franklin", note: "Macon County, where our headquarters and showroom are" },
  { slug: "highlands-nc", name: "Highlands", note: "Plateau homes at 4,118 ft, with photo updates for owners who are away" },
  { slug: "cashiers-nc", name: "Cashiers", note: "Heavy rain, fog and wooded lots in Jackson County" },
  { slug: "sylva-nc", name: "Sylva", note: "Jackson County, served from our Sylva showroom" },
  { slug: "waynesville-nc", name: "Waynesville", note: "Haywood County homes, from Main Street to Lake Junaluska" },
];

export const WhereWeWork = ({ service, intro }: { service: string; intro: string }) => (
  <Section density="default" width="wide" aria-labelledby="where-we-work-h">
    <h2 id="where-we-work-h" className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
      Where we work
    </h2>
    <p className="max-w-3xl font-body text-base text-muted-foreground leading-relaxed mb-6">{intro}</p>
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-where-we-work>
      {TOWNS.map((t) => (
        <li key={t.slug} className="border border-border bg-card p-4">
          <Link to={`/service-areas/${t.slug}`} className="inline-flex items-center gap-2 font-heading font-semibold text-foreground underline-offset-4 hover:underline">
            <MapPin className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
            {service} in {t.name}, NC
          </Link>
          <p className="mt-1 font-body text-body-sm text-muted-foreground">{t.note}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export const ProjectProof = ({ heading, slugs, intro }: { heading: string; slugs: string[]; intro?: string }) => {
  const items = slugs.map((s) => projectDetails.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  if (!items.length) return null;
  return (
    <Section density="default" width="wide" aria-labelledby="project-proof-h">
      <h2 id="project-proof-h" className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
        {heading}
      </h2>
      {intro && <p className="max-w-3xl font-body text-base text-muted-foreground leading-relaxed mb-6">{intro}</p>}
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-project-proof>
        {items.map((p) => (
          <li key={p.slug}>
            <Link to={`/projects/${p.slug}`} className="group block h-full border border-border bg-card overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.heroImage} alt={p.title} width={1600} height={1000} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="mb-1 text-caption font-bold uppercase tracking-wider text-muted-foreground">{p.location}</p>
                <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary">{p.title}</h3>
                <p className="mt-2 font-body text-body-sm text-muted-foreground leading-relaxed line-clamp-3">{p.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 font-heading text-body-xs font-bold uppercase tracking-widest text-primary">
                  See the project <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
};
