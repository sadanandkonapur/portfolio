type Props = {
  id: string;
  children: React.ReactNode;
  title: string;
  eyebrow?: string;
  secondary?: boolean;
};

export function Section({ id, children, title, eyebrow, secondary }: Props) {
  const Heading = secondary ? "h2" : "h1";
  return (
    <section
      id={id}
      aria-labelledby={id + "-title"}
      className={"wrap page-section" + (secondary ? " secondary" : "")}
    >
      {eyebrow && <p className="caption">{eyebrow}</p>}
      <Heading id={id + "-title"}>
        {title}
        <span>.</span>
      </Heading>
      {children}
    </section>
  );
}
