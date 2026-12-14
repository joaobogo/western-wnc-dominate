import { Link } from "react-router-dom";

/**
 * SEO fix list, 14 Dec 2026 (section 2): the "by town" / "nearby towns" link
 * blocks are gone. Pages carry this one line to the service-areas hub instead.
 */
const ServiceAreasLine = ({ className = "" }: { className?: string }) => (
  <p className={`container-rhythm max-w-7xl py-8 font-body text-body text-foreground ${className}`} data-service-areas-line>
    We work across Macon and Jackson County —{" "}
    <Link to="/service-areas" className="text-primary font-semibold underline underline-offset-4 hover:no-underline">
      see service areas
    </Link>
    .
  </p>
);

export default ServiceAreasLine;
