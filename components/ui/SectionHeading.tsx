type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "text-center" : "text-left"}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-widest text-gray-500">
          {eyebrow.toUpperCase()}
        </p>
      ) : null}

      <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
        {title}
      </h2>

      {subtitle ? (
        <p
          className={
            isCenter
              ? "mx-auto mt-3 max-w-2xl text-gray-600"
              : "mt-3 max-w-2xl text-gray-600"
          }
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}