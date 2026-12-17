import { Link } from "react-router-dom";

/**
 * Site Fix Spec 17 Dec 2026 (HL-11): one line on every construction service
 * page linking the others, so the smaller pages (basements, roof and addition,
 * patios, hardscape, siding, handyman) are linked from more than the hub.
 */
export const CONSTRUCTION_SERVICES: { label: string; href: string }[] = [
  { label: "home additions", href: "/construction/additions" },
  { label: "roof and addition projects", href: "/construction/roof-and-addition" },
  { label: "screened porches", href: "/construction/screened-porches" },
  { label: "decks", href: "/construction/decks" },
  { label: "covered patios", href: "/construction/outdoor-living/patios" },
  { label: "hardscape", href: "/construction/outdoor-living/hardscape" },
  { label: "kitchen remodeling", href: "/construction/kitchen-remodeling" },
  { label: "bathroom remodeling", href: "/construction/bathroom-remodeling" },
  { label: "basement finishing", href: "/construction/basements" },
  { label: "home renovations", href: "/construction/renovations" },
  { label: "siding", href: "/construction/siding" },
  { label: "handyman repairs", href: "/construction/handyman" },
];

const OtherConstructionServices = ({ current }: { current: string }) => {
  const items = CONSTRUCTION_SERVICES.filter((s) => s.href !== current);
  return (
    <p className="container-rhythm max-w-7xl pb-10 font-body text-body text-foreground" data-other-construction>
      <span className="font-semibold">Other construction services:</span>{" "}
      {items.map((s, i) => (
        <span key={s.href}>
          {i > 0 && (i === items.length - 1 ? " and " : ", ")}
          <Link to={s.href} className="text-primary underline underline-offset-4 hover:no-underline">
            {s.label}
          </Link>
        </span>
      ))}
      .
    </p>
  );
};

export default OtherConstructionServices;
