import ServiceAreasLine from "@/components/seo/ServiceAreasLine";

interface TownServiceLinksProps {
  service: string;
  label?: string;
  heading?: string;
  intro?: string;
  className?: string;
  townPages?: string[];
}

/**
 * SEO fix list, 14 Dec 2026 (section 2): service and cost pages no longer list
 * town or town x service links. The old props are kept so callers still compile;
 * every page now gets the single service-areas line.
 */
const TownServiceLinks = ({ className = "" }: TownServiceLinksProps) => <ServiceAreasLine className={className} />;

export default TownServiceLinks;
