type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionIntroProps) {
  const aligned = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={aligned}>
      <span className={align === "center" ? "eyebrow justify-center" : "eyebrow"}>
        {eyebrow}
      </span>
      <h2 className="section-title mt-5 text-balance">{title}</h2>
      <p className="lede mt-5">{description}</p>
    </div>
  );
}
