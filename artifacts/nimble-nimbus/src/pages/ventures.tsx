import {
  GitBranchPlus,
  Wrench,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";
import { Shell } from "@/components/layout/shell";
import { PageHero } from "@/components/layout/page-hero";
import { RouteBridge } from "@/components/layout/route-bridge";
import { ProjectCard } from "@/components/project-card";
import { DisciplineFigure } from "@/components/discipline-figure";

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
          <div className="section-kicker reveal">
            <span className="line" aria-hidden="true" />
            <span className="mono">Ventures // Solution acceleration</span>
          </div>
          <div className="lab-sprint">
            <DisciplineFigure variant="experiment" word="Experiment" />
            <div className="sprint-copy reveal delay-1">
              <strong>
                Some ideas need
                <br />a longer runway.
              </strong>
              <p>
                Ventures is the close, practical partnership between a
                promising prototype and a first product people can use. We shape
                the product, the story, and the operating rhythm together,
                keeping the team small enough to hear what the work is saying.
              </p>
              <p>
                The milestone is a tested MVP with a clear reason to keep
                going.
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
        </div>
      </section>
      <section className="section deep-field">
        <div className="section-inner">
          <div className="section-kicker reveal">
            <span className="line" aria-hidden="true" />
            <span className="mono">Ventures // Live products</span>
          </div>
          <div className="editorial-split project-row">
            <ProjectCard
              tag="DIVVO.ME // TRIP LEDGER"
              badge="OFFLINE READY"
              footer="ONE PRIVATE LINK · ZERO ACCOUNTS · FEWEST TRANSFERS"
              ariaLabel="divvo brand mark"
              image={{
                src: "/divvo-mark.png",
                alt: "divvo brand mark",
                background: "#121417",
              }}
            />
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
        surface="deep"
      />
    </Shell>
  );
}
