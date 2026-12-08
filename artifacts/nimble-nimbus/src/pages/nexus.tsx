import { Wrench, PenTool, UserStar, ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/layout/shell";
import { PageHero } from "@/components/layout/page-hero";
import { RouteBridge } from "@/components/layout/route-bridge";

const rosterRoles = [
  {
    title: "Builders",
    copy: "Technical range for making the first durable version.",
    icon: Wrench,
  },
  {
    title: "Storytellers",
    copy: "Language and narrative that make the idea legible.",
    icon: PenTool,
  },
  {
    title: "Specialists",
    copy: "Deep context for the exact edge that matters.",
    icon: UserStar,
  },
];

export default function Nexus() {
  return (
    <Shell>
      <PageHero
        tag="Nexus"
        title="Bring the right"
        emphasis="orbit."
        description="The Talent Syndicate & Partnership layer that brings an idea to life — with the exact people its next chapter needs."
      />
      <section className="section editorial-body">
        <div className="section-inner">
          <div className="editorial-split">
            <span className="editorial-label mono reveal">
              Nexus // The partnership layer
            </span>
            <div className="editorial-copy reveal delay-1">
              <p>
                The right collaborator does more than add capacity. They change
                the quality of the room.
              </p>
              <p>
                Nexus is our trusted network of builders, storytellers, and
                specialists. We pull specialists in when there is an actual gap
                to fill. Clear scope, full context, no guesswork.
              </p>
              <p className="small-copy">
                No endless bench. No warm-body staffing. A carefully composed
                orbit for the work in front of you.
              </p>
            </div>
          </div>
          <div className="incubation-line">
            {rosterRoles.map(({ title, copy, icon: Icon }) => (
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
                Nexus // Active partnership
              </span>
              <figure
                className="reveal"
                aria-label="Sidestep life design club formats schematic"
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
                  <span>SIDESTEP // CLUB FORMAT</span>
                  <span
                    style={{
                      padding: "2px 8px",
                      borderRadius: "999px",
                      background: "var(--wash)",
                      color: "var(--accent)",
                    }}
                  >
                    LONDON
                  </span>
                </div>
                <svg
                  viewBox="0 0 320 132"
                  width="100%"
                  role="img"
                  aria-label="Diagram showing Sidestep's three experiment formats: Salons, Crews, and Sidequests"
                  style={{ display: "block", marginTop: "16px" }}
                >
                  <line x1="24" y1="24" x2="24" y2="108" stroke="rgba(142, 197, 252, 0.4)" strokeWidth="1.2" strokeDasharray="3 3" />

                  <circle cx="24" cy="24" r="5" fill="#113264" stroke="#8EC5FC" strokeWidth="1.5" />
                  <rect x="44" y="8" width="272" height="30" rx="4" fill="rgba(142, 197, 252, 0.1)" stroke="rgba(212, 229, 249, 0.25)" />
                  <text x="56" y="27" fill="#EAF2FD" fontSize="10" fontFamily="monospace">01 · SALONS</text>
                  <text x="150" y="27" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Supperclub conversations</text>

                  <circle cx="24" cy="66" r="5" fill="#113264" stroke="#8EC5FC" strokeWidth="1.5" />
                  <rect x="44" y="50" width="272" height="30" rx="4" fill="rgba(142, 197, 252, 0.14)" stroke="rgba(142, 197, 252, 0.45)" />
                  <text x="56" y="69" fill="#EAF2FD" fontSize="10" fontFamily="monospace">02 · CREWS</text>
                  <text x="150" y="69" fill="#D4E5F9" fontSize="10" fontFamily="monospace">12-week peer cohorts</text>

                  <circle cx="24" cy="108" r="5" fill="#EAF2FD" stroke="#8EC5FC" strokeWidth="1.5" />
                  <rect x="44" y="92" width="272" height="30" rx="4" fill="rgba(142, 197, 252, 0.18)" stroke="#8EC5FC" strokeOpacity="0.6" />
                  <text x="56" y="111" fill="#EAF2FD" fontSize="10" fontFamily="monospace">03 · SIDEQUEST</text>
                  <text x="150" y="111" fill="#D4E5F9" fontSize="10" fontFamily="monospace">Multi-day field detours</text>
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
                  CO-FOUNDED VIA NEXUS · WITH CALUM FORSYTH
                </div>
              </figure>
            </div>
            <div className="editorial-copy reveal delay-1">
              <p>
                <a
                  href="https://calumforsyth.substack.com/p/8536d263-b574-4d34-addd-e90dda9ef14d"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--accent)",
                    textDecoration: "underline",
                    textUnderlineOffset: "5px",
                  }}
                >
                  Sidestep
                </a>{" "}
                is a life design club built with Design Strategy Director{" "}
                <a
                  href="https://www.linkedin.com/in/calum-forsyth-7337636/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--accent)",
                    textDecoration: "underline",
                    textUnderlineOffset: "5px",
                  }}
                >
                  Calum Forsyth
                </a>{" "}
                for people who feel out of sync, not in crisis — big ideas,
                little experiments, and a practical way to escape default mode.
              </p>
              <p className="small-copy">
                The first venture from the Nimble Nimbus Nexus syndicate,
                Sidestep reimagines stale networking events for curious
                professionals navigating the messy middle. Built around curated
                London supperclub salons, it swaps transactional key-note
                speeches for dinner-table honesty, high-trust sensemaking, and
                bold thought experiments.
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
                  href="https://calumforsyth.substack.com/p/8536d263-b574-4d34-addd-e90dda9ef14d"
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
                  <span>Read Sidestep on Substack</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  href="https://luma.com/lu74gc5d"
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
                  <span>Join the next salon on Luma</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <RouteBridge
        next="/insights"
        nextLabel="Read Insights"
        label="Next // Knowledge base and deep dives"
      />
    </Shell>
  );
}
