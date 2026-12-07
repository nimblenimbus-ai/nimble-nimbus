import { Wrench, Users, PenTool, UserStar, ArrowUpRight } from "lucide-react";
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
    title: "Operators",
    copy: "Practical judgment when the product meets the world.",
    icon: Users,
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
                Nexus is our trusted network of builders, operators, storytellers,
                and specialists. We pull specialists in when there is an actual
                gap to fill. Clear scope, full context, no guesswork.
              </p>
              <p className="small-copy">
                No endless bench. No warm-body staffing. A carefully composed
                orbit for the work in front of you.
              </p>
            </div>
          </div>
          <div className="nexus-roster">
            {rosterRoles.map(({ title, copy, icon: Icon }) => (
              <article className="roster-item reveal" key={title}>
                <span className="roster-icon" aria-hidden="true">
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
            <span className="editorial-label mono reveal">
              Nexus // Active partnership
            </span>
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
                is a life design club built with Calum Forsyth for people who
                feel out of sync, not in crisis — big ideas, little experiments,
                and a practical way to escape default mode.
              </p>
              <p className="small-copy">
                Co-founded through Nimble Nimbus&rsquo;s Nexus syndicate,
                Sidestep brings curious professionals together across London
                supperclub salons, 12-week peer crews, and multi-day Sidequest
                detours.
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
