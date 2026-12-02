import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  heading: string;
  subtext?: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageHeader({
  eyebrow,
  heading,
  subtext,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <header className="grain relative bg-deep pt-40 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
      {/* Fine blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-60 [background-size:56px_56px] [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_75%)]"
      />
      {/* Emerald glow */}
      <div aria-hidden="true" className="absolute -top-40 -right-20 w-[640px] h-[640px] rounded-full bg-brand/30 blur-[140px] pointer-events-none" />

      <div className="relative max-w-[1240px] mx-auto px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 flex-wrap">
            <li>
              <Link
                href="/"
                className="text-[14px] text-white/60 hover:text-white transition-colors"
              >
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, i) => (
              <li key={i} className="flex items-center gap-2">
                <ChevronRight size={13} className="text-white/35" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="text-[14px] text-white/60 hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[14px] text-white">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Eyebrow */}
        <p className="inline-flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-brand-bright font-medium mb-6">
          <span aria-hidden="true" className="h-px w-7 bg-brand-bright" />
          {eyebrow}
        </p>

        {/* Heading */}
        <h1
          className="!text-white font-bold mb-6 leading-[1.02] tracking-[-0.042em] max-w-4xl"
          style={{ fontSize: "clamp(40px, 5.6vw, 80px)" }}
        >
          {heading}
        </h1>

        {/* Subtext */}
        {subtext && (
          <p className="text-white/70 text-[17px] md:text-[20px] leading-[1.6] max-w-2xl">
            {subtext}
          </p>
        )}
      </div>
    </header>
  );
}
