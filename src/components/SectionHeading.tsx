
import Reveal from "./Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  kicker,
  title,
  highlight,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <Reveal className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="section-kicker">{kicker}</span>

      <h2 className="section-title">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>

      {description && (
        <p className="section-description">{description}</p>
      )}
    </Reveal>
  );
}
