import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  alt?: boolean; // uses surface-alt background (soft-cloud)
}

export function Section({ children, className, id, alt }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-24 lg:py-32",
        alt ? "bg-soft-cloud" : "bg-bg",
        className
      )}
    >
      {children}
    </section>
  );
}

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("max-w-[1240px] mx-auto px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-mute font-medium mb-5",
        className
      )}
    >
      <span aria-hidden="true" className="h-px w-7 bg-brand" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  center?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  subtext,
  center,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(center && "text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-heading text-[clamp(2rem,4.2vw,3.5rem)] font-bold text-ink mb-5 leading-[1.05] tracking-[-0.038em]">
        {heading}
      </h2>
      {subtext && (
        <p className={cn("text-mute text-base lg:text-lg leading-relaxed max-w-2xl", center && "mx-auto")}>
          {subtext}
        </p>
      )}
    </div>
  );
}
