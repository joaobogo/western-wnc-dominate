import { Link } from "react-router-dom";

/**
 * One sentence + link. SEO round 3 (30 Nov 2026): the full "Who shows up at
 * your property" block now lives only on /roofing; service pages carry this
 * line instead of repeating the block word for word.
 */
const WhoShowsUpLine = ({ className = "" }: { className?: string }) => (
  <p className={`container-tight py-6 font-body text-body-sm text-foreground/85 ${className}`}>
    Your project is run by our own Franklin-based crew, with one named contact from the first visit to the final
    walkthrough.{" "}
    <Link to="/team" className="font-semibold text-primary underline underline-offset-4">
      Meet the team
    </Link>
    {/* HL-11 (Site Fix Spec, 17 Dec 2026) */}
    , read{" "}
    <Link to="/about" className="font-semibold text-primary underline underline-offset-4">
      about Highlander
    </Link>{" "}
    or see{" "}
    <Link to="/certifications" className="font-semibold text-primary underline underline-offset-4">
      our certifications
    </Link>
    .
  </p>
);

export default WhoShowsUpLine;
