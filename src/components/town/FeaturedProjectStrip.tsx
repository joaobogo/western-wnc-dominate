import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";

/**
 * Round 5 (2 Dec 2026): a town's real project shown right under the hero, so
 * the first screen carries local proof: photo, one line on the job, a link.
 * Renders nothing when the slug is not a documented project.
 */
const FeaturedProjectStrip = ({ slug, line }: { slug: string; line: string }) => {
  const p = getProjectBySlug(slug);
  if (!p) return null;
  const img = p.cardImage ?? p.heroImage;
  return (
    <section aria-label={`Recent project: ${p.title}`} className="border-b border-border bg-card">
      <div className="container-tight flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6">
        <img
          src={img}
          alt={`${p.title}, ${p.location}`}
          width={320}
          height={213}
          loading="eager"
          decoding="async"
          className="h-28 w-full rounded-sm object-cover sm:h-24 sm:w-40 shrink-0"
        />
        <div className="min-w-0">
          <p className="eyebrow mb-1 text-muted-foreground">Recent project · {p.location}</p>
          <p className="font-body text-body text-foreground">{line}</p>
          <Link to={`/projects/${p.slug}`} className="mt-1 inline-flex items-center gap-1.5 font-semibold text-primary underline underline-offset-4">
            See the {p.location.replace(/, NC$/, "")} project <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjectStrip;
