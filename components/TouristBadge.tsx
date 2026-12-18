export type TouristBadgeVariant =
  | "horizontal"
  | "square"
  | "button"
  | "banner"
  | "seal"
  | "micro";

export type TouristBadgeTheme = "light" | "dark";

interface TouristBadgeProps {
  variant?: TouristBadgeVariant;
  theme?: TouristBadgeTheme;
  className?: string;
}

export function TouristBadge({
  variant = "horizontal",
  theme = "light",
  className,
}: TouristBadgeProps): React.ReactElement {
  const src = `https://badge.tourist.com/badge/100248.svg?variant=${variant}&theme=${theme}&msg=discount&lang=en&v=2`;

  return (
    <a
      href="https://tourist.com/p/100248?s=website"
      target="_blank"
      rel="noopener"
      className={className}
      style={{ maxWidth: "100%" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Tourist Friendly – special offers for Tourist Card holders"
        style={{
          border: 0,
          height: 56,
          width: "auto",
          maxWidth: "100%",
          objectFit: "contain",
        }}
      />
    </a>
  );
}
