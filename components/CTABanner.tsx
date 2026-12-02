import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Button from "@/components/ui/Button";

interface CTABannerProps {
  heading?: string;
  subtext?: string;
}

export default function CTABanner({
  heading = "Planning a shutdown, erection or maintenance project?",
  subtext = "Talk to our engineers. We mobilise quickly and work safely with zero deviation.",
}: CTABannerProps) {
  return (
    <section className="py-20 lg:py-28 bg-bg">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
        <div className="grain relative isolate rounded-[28px] overflow-hidden bg-deep text-white p-8 sm:p-12 lg:p-16 ring-1 ring-white/10 shadow-[0_40px_80px_-40px_rgba(7,18,13,0.6)]">
          {/* Glow + grid */}
          <div aria-hidden="true" className="absolute -top-32 -right-24 -z-10 w-[520px] h-[520px] rounded-full bg-brand/40 blur-[120px]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-50 [background-size:48px_48px] [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-brand-bright font-medium mb-6">
                <span aria-hidden="true" className="h-px w-7 bg-brand-bright" />
                Let&apos;s build together
              </p>
              <h2 className="!text-white font-bold mb-5 leading-[1.04] tracking-[-0.04em]" style={{ fontSize: "clamp(30px, 4vw, 52px)" }}>
                {heading}
              </h2>
              <p className="text-white/65 text-base lg:text-lg leading-relaxed max-w-xl">
                {subtext}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0 w-full sm:w-auto">
              <Button href="/contact" size="lg" variant="accent" magnetic>
                Request a Quote
              </Button>

              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 hover:border-white/35 backdrop-blur-md font-semibold text-[15.5px] transition-colors duration-300 active:scale-[0.98]"
              >
                <Phone size={16} />
                <span className="tabular">+91 {siteConfig.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
