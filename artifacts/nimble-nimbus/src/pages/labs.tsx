import { ScanEye, FlaskConical, ArrowBigRightDash, ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/layout/shell";
import { PageHero } from "@/components/layout/page-hero";
import { RouteBridge } from "@/components/layout/route-bridge";
import { ProjectCard } from "@/components/project-card";

export default function Labs() {
  return (
    <Shell>
      <PageHero
        tag="Labs"
        title="Find what’s"
        emphasis="real."
        description="Rapid solo discovery and prototyping sprints for the moment when the question is still more valuable than the answer."
      />
      <section
        className="section editorial-body"
        data-testid="section-labs-sprint"
      >
        <div className="section-inner">
          <div className="section-kicker reveal">
            <span className="line" aria-hidden="true" />
            <span className="mono">Labs // Short runway, real signal</span>
          </div>
          <div className="lab-sprint">
            <div className="sprint-figure reveal" aria-hidden="true">
              <div className="sprint-orbit" />
              <span className="sprint-word">Discover</span>
            </div>
            <div className="sprint-copy reveal delay-1">
              <strong>
                One focused sprint.
                <br />A more useful unknown.
              </strong>
              <p>
                We work beside you, not around you. A compact run of interviews,
                framing, experiments, and one convincing prototype turns the fog
                into a decision.
              </p>
              <p>
                Labs is designed for solo founders, independent operators, and
                small teams before the overhead arrives.
              </p>
            </div>
          </div>
          <div className="incubation-line">
            {[
              {
                title: "Frame",
                copy: "The sharpest version of the problem and the audience who feels it.",
                icon: ScanEye,
              },
              {
                title: "Test",
                copy: "Fast artifacts that invite a real response instead of a polite opinion.",
                icon: FlaskConical,
              },
              {
                title: "Hand off",
                copy: "A clear next move: build, partner, pause, or let it go.",
                icon: ArrowBigRightDash,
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
        </div>
      </section>
      <section className="section deep-field">
        <div className="section-inner">
          <div className="section-kicker reveal">
            <span className="line" aria-hidden="true" />
            <span className="mono">Labs // Active builds</span>
          </div>

          <div className="editorial-split project-row">
            <ProjectCard
              tag="PORTFOLIO ANALYSER // LOOK-THROUGH"
              badge="BUILT"
              footer="COMPANIES · SECTORS · GEOGRAPHY"
              ariaLabel="Portfolio Analyser ETF look-through schematic"
            >
              <svg viewBox="0 0 320 120" width="100%" role="img" aria-label="ETF look-through decomposition diagram" style={{ display: "block" }}>
                <rect x="2" y="16" width="106" height="34" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                <text x="12" y="37" fill="#D4E5F9" fontSize="10" fontFamily="monospace">ETF Holdings</text>

                <rect x="2" y="68" width="106" height="34" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                <text x="12" y="89" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Overlap Check</text>

                <path d="M116 33 C142 33, 142 60, 166 60 M116 85 C142 85, 142 60, 166 60" fill="none" stroke="#8EC5FC" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="168" cy="60" r="3" fill="#EAF2FD" />

                <rect x="184" y="12" width="134" height="26" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.5" />
                <text x="194" y="29" fill="#EAF2FD" fontSize="10" fontFamily="monospace">Top Stocks   34%</text>

                <rect x="184" y="46" width="134" height="26" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.5" />
                <text x="194" y="63" fill="#EAF2FD" fontSize="10" fontFamily="monospace">Tech Weight  41%</text>

                <rect x="184" y="80" width="134" height="26" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.5" />
                <text x="194" y="97" fill="#EAF2FD" fontSize="10" fontFamily="monospace">US Exposure  68%</text>
              </svg>
            </ProjectCard>
            <div className="editorial-copy reveal delay-1">
              <p>
                Portfolio Analyser looks through every ETF you hold to show
                what you actually own.
              </p>
              <p className="small-copy">
                It breaks each fund down into its underlying companies, sectors,
                and countries so you can spot hidden overlap and concentration
                risk across your whole portfolio.
              </p>
            </div>
          </div>

          <div className="editorial-split project-row">
            <ProjectCard
              tag="STACKWISE // SUPPLEMENT AUDIT"
              badge="IN SPRINT"
              footer="ACTIVE INGREDIENTS (MG/MCG) · CONFLICT CHECK"
              ariaLabel="Stackwise supplement audit schematic"
            >
              <svg viewBox="0 0 320 120" width="100%" role="img" aria-label="Supplement stack conflict and timing schedule diagram" style={{ display: "block" }}>
                <rect x="2" y="10" width="146" height="28" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                <text x="12" y="28" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Magnesium  400 mg</text>

                <rect x="2" y="46" width="146" height="28" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                <text x="12" y="64" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Zinc       15 mg</text>

                <rect x="2" y="82" width="146" height="28" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.28)" />
                <text x="12" y="100" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Vitamin D  25 mcg</text>

                <rect x="172" y="16" width="146" height="38" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.55" />
                <text x="182" y="34" fill="#EAF2FD" fontSize="10" fontFamily="monospace">AM · With Food</text>
                <text x="182" y="47" fill="#8EC5FC" fontSize="9" fontFamily="monospace">Vitamin D + Zinc</text>

                <rect x="172" y="64" width="146" height="38" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.55" />
                <text x="182" y="82" fill="#EAF2FD" fontSize="10" fontFamily="monospace">PM · Wind Down</text>
                <text x="182" y="95" fill="#8EC5FC" fontSize="9" fontFamily="monospace">Magnesium separated</text>
              </svg>
            </ProjectCard>
            <div className="editorial-copy reveal delay-1">
              <p>
                Stackwise audits your daily supplement stack in under two
                minutes.
              </p>
              <p className="small-copy">
                Enter your bottles to break down active ingredients into mg and
                mcg, flag duplicate doses or mineral competition, and generate a
                four-phase daily schedule.
              </p>
            </div>
          </div>

          <div className="editorial-split project-row">
            <ProjectCard
              tag="LINKSTACK // STUDIO HUB"
              badge="LIVE"
              footer="LINKSTACK.NIMBLENIMBUS.CO.UK · SELF-HOSTED"
              ariaLabel="LinkStack studio navigation portal schematic"
            >
              <svg viewBox="0 0 320 120" width="100%" role="img" aria-label="LinkStack studio directory card diagram" style={{ display: "block" }}>
                <rect x="2" y="10" width="316" height="28" rx="4" fill="rgba(142, 197, 252, 0.16)" stroke="#8EC5FC" strokeOpacity="0.55" />
                <text x="14" y="28" fill="#EAF2FD" fontSize="10" fontFamily="monospace">01 · NIMBLE NIMBUS STUDIO</text>

                <rect x="2" y="46" width="316" height="28" rx="4" fill="rgba(142, 197, 252, 0.12)" stroke="rgba(212, 229, 249, 0.32)" />
                <text x="14" y="64" fill="#D4E5F9" fontSize="10" fontFamily="monospace">02 · DIVVO EXPENSE SHARING</text>

                <rect x="2" y="82" width="316" height="28" rx="4" fill="rgba(142, 197, 252, 0.12)" stroke="rgba(212, 229, 249, 0.32)" />
                <text x="14" y="100" fill="#D4E5F9" fontSize="10" fontFamily="monospace">03 · INSIGHTS &amp; FIELD NOTES</text>
              </svg>
            </ProjectCard>
            <div className="editorial-copy reveal delay-1">
              <p>
                <a
                  href="https://linkstack.nimblenimbus.co.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--accent)",
                    textDecoration: "underline",
                    textUnderlineOffset: "5px",
                  }}
                >
                  LinkStack
                </a>{" "}
                is Nimble Nimbus&rsquo;s self-hosted navigation hub for studio
                tools, ventures, and dispatches.
              </p>
              <p className="small-copy">
                One fast, studio-branded directory that keeps every live build
                and publication easy to reach in a single place.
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
                  href="https://linkstack.nimblenimbus.co.uk/"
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
                  <span>Visit LinkStack</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <RouteBridge
        next="/ventures"
        nextLabel="Enter Ventures"
        label="Next // Solution acceleration until MVP"
      />
    </Shell>
  );
}
