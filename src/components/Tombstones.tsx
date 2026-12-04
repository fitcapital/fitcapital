import cloudhesive from "@/assets/clients/cloudhesive.png";
import observe from "@/assets/clients/observe.png";
import obsidian from "@/assets/clients/obsidian.png";
import pipedreams from "@/assets/clients/pipedreams.png";
import savvy from "@/assets/clients/savvy.png";
import stake from "@/assets/clients/stake.png";
import tqa from "@/assets/clients/tqa.png";
import trustlogix from "@/assets/clients/trustlogix.png";
import incorta from "@/assets/clients/incorta.png";
import praxent from "@/assets/clients/praxent.png";
import symphonyai from "@/assets/clients/symphonyai.png";
import hyperbolic from "@/assets/clients/hyperbolic.png";

// Existing logos are pre-padded at ~30px tall. The three new logos have tight
// bounding boxes and native height 70px, so they render ~2x larger at the same
// CSS height. Scale them down so all logos share the same optical size.
const TIGHT = "h-4 md:h-6";
const DEFAULT_SIZE = "h-7 md:h-10";
const LARGER = "h-[2.1875rem] md:h-[3.125rem]";
// 25% below DEFAULT_SIZE (28px -> 21px, 40px -> 30px)
const SMALLER = "h-[1.3125rem] md:h-[1.875rem]";
// 12.5% below DEFAULT_SIZE (28px -> 24.5px, 40px -> 35px) — Observe, Savvy
const SLIGHTLY_SMALLER = "h-[1.53125rem] md:h-[2.1875rem]";

const LOGOS: { src: string; alt: string; sizeClass?: string; className?: string }[] = [
  { src: cloudhesive, alt: "CloudHesive", className: "brightness-0 invert contrast-200" },
  { src: hyperbolic, alt: "Hyperbolic", sizeClass: SMALLER },
  { src: incorta, alt: "Incorta", sizeClass: TIGHT },
  { src: observe, alt: "Observe", sizeClass: SLIGHTLY_SMALLER },
  { src: obsidian, alt: "Obsidian" },
  { src: pipedreams, alt: "Pipedreams", sizeClass: LARGER },
  { src: praxent, alt: "Praxent", sizeClass: TIGHT },
  { src: savvy, alt: "Savvy", sizeClass: SLIGHTLY_SMALLER },
  { src: stake, alt: "Stake", sizeClass: SMALLER },
  { src: symphonyai, alt: "SymphonyAI", sizeClass: TIGHT },
  { src: tqa, alt: "TQA", sizeClass: SMALLER },
  { src: trustlogix, alt: "TrustLogix" },
];

const LOGO_GROUPS = [0, 1, 2, 3];

export function Tombstones() {
  return (
    <section id="transactions" className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="eyebrow">Select Clients</div>
          <h2 className="mt-4 text-4xl md:text-5xl text-balance">
            Partnering with exceptional companies.
          </h2>
        </div>
      </div>

      <div
        className="mt-10 relative overflow-hidden border-y border-border bg-[#0a0a0a]"
        aria-label="Client logos"
      >
        {/* edge fades over the dark strip */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#0a0a0a] to-transparent" />

        <div className="marquee-track flex items-center py-10 w-max">
          {LOGO_GROUPS.map((groupIdx) => (
            <div
              key={groupIdx}
              className="flex items-center gap-24 pr-24"
              aria-hidden={groupIdx > 0}
            >
              {LOGOS.map((logo, i) => (
                <img
                  key={i}
                  src={logo.src}
                  alt={logo.alt}
                  loading="eager"
                  decoding="async"
                  className={`${logo.sizeClass ?? DEFAULT_SIZE} w-auto object-contain shrink-0 [image-rendering:auto] ${logo.className ?? "brightness-0 invert"}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
