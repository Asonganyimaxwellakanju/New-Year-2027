import type { ComponentPropsWithoutRef } from "react";

type Variant = "foil" | "engraved";

const base =
  "group relative inline-flex min-h-13 cursor-pointer items-center justify-center gap-3 rounded-[2px] whitespace-nowrap px-7 text-lg font-semibold transition duration-500 ease-ceremony active:scale-[0.98] active:duration-100 disabled:cursor-default sm:px-9";

const variants: Record<Variant, string> = {
  foil: "bg-[linear-gradient(105deg,#b98a3d,#f1d898_38%,#d0a253_62%,#a87a34)] bg-size-[160%_100%] text-ink shadow-[0_0_34px_rgb(217_181_108/0.22)] hover:bg-right hover:shadow-[0_0_54px_rgb(217_181_108/0.42)]",
  engraved:
    "border border-gold/45 bg-ink/50 text-gold-pale hover:border-gold hover:bg-gold/10",
};

type Props = { variant?: Variant } & (
  | ({ href: string } & ComponentPropsWithoutRef<"a">)
  | ({ href?: undefined } & ComponentPropsWithoutRef<"button">)
);

/** The one button style of the experience; renders a link when given an href. */
export function GoldButton({ variant = "foil", className = "", children, ...props }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {variant === "foil" && (
        <span aria-hidden className="absolute inset-1 rounded-[1px] border border-ink/25" />
      )}
      {children}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
