import {
  GitBranchPlus,
  Wrench,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";
import { Shell } from "@/components/layout/shell";
import { PageHero } from "@/components/layout/page-hero";
import { RouteBridge } from "@/components/layout/route-bridge";

export default function Ventures() {
  return (
    <Shell>
      <PageHero
        tag="Ventures"
        title="Stay for the"
        emphasis="build."
        description="Solution acceleration until an MVP is built, tested, and ready for the kind of attention that makes it stronger."
      />
      <section className="section editorial-body">
        <div className="section-inner">
          <div className="editorial-split">
            <span className="editorial-label mono reveal">
              Ventures // Solution acceleration
            </span>
            <div className="editorial-copy reveal delay-1">
              <p>
                Some ideas need a longer runway. Ventures is the close, practical
                partnership between a promising prototype and a first product
                people can use.
              </p>
              <p>
                We shape the product, the story, and the operating rhythm together
                — keeping the team small enough to hear what the work is saying.
              </p>
              <p className="small-copy">
                The milestone is not a launch-shaped date. It is a tested MVP with
                a reason to keep going.
              </p>
            </div>
          </div>
          <div className="incubation-line">
            {[
              {
                title: "Shape",
                copy: "Turn the prototype into a product point of view with edges.",
                icon: GitBranchPlus,
              },
              {
                title: "Make",
                copy: "Design, engineering, and the unglamorous decisions between them.",
                icon: Wrench,
              },
              {
                title: "Prove",
                copy: "Put the MVP in the world and learn what deserves another mile.",
                icon: ChartNoAxesCombined,
              },
            ].map(({ title, copy, icon: Icon }) => (
              <article className="incubation-item reveal" key={title}>
                <span className="incubation-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
          <div
            className="editorial-split"
            style={{
              marginTop: "clamp(56px, 7vw, 96px)",
              paddingTop: "clamp(48px, 6vw, 80px)",
              borderTop: "1px solid var(--line)",
            }}
          >
            <div>
              <span className="editorial-label mono reveal">
                Ventures // Live product
              </span>
              <figure
                className="reveal"
                aria-label="divvo expense simplification schematic"
                style={{
                  margin: "24px 0 0",
                  padding: "20px",
                  border: "1px solid var(--line)",
                  borderRadius: "6px",
                  background: "rgba(17, 50, 100, 0.52)",
                }}
              >
                <div
                  className="mono"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    color: "var(--display)",
                    paddingBottom: "14px",
                    borderBottom: "1px solid var(--line)",
                  }}
                >
                  <span>DIVVO.ME // TRIP LEDGER</span>
                  <span
                    style={{
                      padding: "2px 8px",
                      borderRadius: "999px",
                      background: "var(--wash)",
                      color: "var(--accent)",
                    }}
                  >
                    OFFLINE READY
                  </span>
                </div>
                <svg
                  viewBox="0 0 320 132"
                  width="100%"
                  role="img"
                  aria-label="Diagram showing multiple shared expenses collapsing into minimal bank transfers"
                  style={{ display: "block", marginTop: "16px" }}
                >
                  <rect x="2" y="8" width="122" height="28" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                  <text x="12" y="26" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Dinner · £180</text>

                  <rect x="2" y="48" width="122" height="28" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                  <text x="12" y="66" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Rail · £240</text>

                  <rect x="2" y="88" width="122" height="28" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                  <text x="12" y="106" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Fuel · £90</text>

                  <path d="M132 22 C156 22, 152 62, 174 62 M132 62 L174 62 M132 102 C156 102, 152 62, 174 62" fill="none" stroke="#8EC5FC" strokeWidth="1.2" strokeDasharray="3 3" />
                  <circle cx="176" cy="62" r="3" fill="#EAF2FD" />

                  <rect x="190" y="24" width="128" height="32" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.55" />
                  <text x="200" y="44" fill="#EAF2FD" fontSize="10" fontFamily="monospace">Alex → Jek  £60</text>

                  <rect x="190" y="68" width="128" height="32" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.55" />
                  <text x="200" y="88" fill="#EAF2FD" fontSize="10" fontFamily="monospace">Sam → Jek   £45</text>
                </svg>
                <div
                  className="mono"
                  style={{
                    marginTop: "12px",
                    paddingTop: "12px",
                    borderTop: "1px solid var(--line)",
                    fontSize: "10px",
                    letterSpacing: "0.06em",
                    color: "var(--subtext)",
                  }}
                >
                  ONE PRIVATE LINK · ZERO ACCOUNTS · FEWEST TRANSFERS
                </div>
              </figure>
            </div>
            <div className="editorial-copy reveal delay-1">
              <p>
                <a
                  href="https://divvo.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--accent)",
                    textDecoration: "underline",
                    textUnderlineOffset: "5px",
                  }}
                >
                  divvo
                </a>{" "}
                is a free, browser-based app to split bills and track shared
                expenses for group trips, households, and friends — built and
                operated by Nimble Nimbus.
              </p>
              <p className="small-copy">
                Share one private link in a group chat so everyone logs
                unlimited expenses straight from their browser, even offline.
                Built-in currency conversion, one-tap perspective switching, and
                automatic debt simplification turn a trip into the fewest
                transfers across any bank, with one-click Splitwise import and
                no account required.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "24px",
                  marginTop: "24px",
                  fontSize: "15px",
                  fontWeight: 600,
                  letterSpacing: 0,
                }}
              >
                <a
                  href="https://divvo.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "var(--accent)",
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                  }}
                >
                  <span>Visit divvo.me</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  href="https://divvo.me/compare"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "var(--display)",
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                  }}
                >
                  <span>Compare divvo</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <RouteBridge
        next="/nexus"
        nextLabel="Meet Nexus"
        label="Next // Talent syndicate and partnerships"
      />
    </Shell>
  );
}
