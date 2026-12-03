import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  QA_REVIEWER,
  QA_UPDATED_ISO,
  QA_UPDATED_LABEL,
  type QuickAnswerContent,
} from "@/data/quick-answers";

/** **bold** and [label](href) in a lede, as React nodes (no innerHTML). */
const renderLede = (text: string): ReactNode[] => {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[3].startsWith("/")) out.push(<Link key={k++} to={m[3]}>{m[2]}</Link>);
    else out.push(<a key={k++} href={m[3]} target="_blank" rel="noopener noreferrer">{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

interface Props {
  qa: QuickAnswerContent;
  className?: string;
}

/**
 * December 2026 core update guide §5: the Quick answer box. Real, server-
 * rendered HTML in the guide's markup (section.quick-answer > .qa-label,
 * .qa-lede, ul.qa-facts, .qa-meta), placed directly under the H1 and byline.
 * No animation and no client-only state, so the prerendered HTML is the box
 * and nothing shifts after load.
 */
const QuickAnswer = ({ qa, className = "" }: Props) => (
  <section className={`quick-answer ${className}`} aria-labelledby="qa-title" data-quick-answer>
    <p id="qa-title" className="qa-label">Quick answer</p>
    {/* The question is visible so the FAQPage entry it feeds matches the page. */}
    <p className="qa-question">{qa.question}</p>
    <p className="qa-lede">{renderLede(qa.lede)}</p>
    <ul className="qa-facts">
      {qa.facts.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
    {qa.links.length > 0 && (
      <p className="qa-links">
        {qa.links.map((l, i) => (
          <Fragment key={l.href}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <Link to={l.href}>{l.label}</Link>
          </Fragment>
        ))}
      </p>
    )}
    <p className="qa-meta">
      {QA_REVIEWER} · Updated <time dateTime={QA_UPDATED_ISO}>{QA_UPDATED_LABEL}</time>
    </p>
  </section>
);

export default QuickAnswer;
