type FigureVariant = "discover" | "experiment" | "connect" | "learn";

interface DisciplineFigureProps {
  variant: FigureVariant;
  word: string;
}

/**
 * Architectural Atmospheric Blue geometric composition used in the
 * discipline overview band across Labs, Ventures, Nexus, and Insights.
 */
export function DisciplineFigure({ variant, word }: DisciplineFigureProps) {
  return (
    <div className="sprint-figure reveal" aria-hidden="true">
      {variant === "discover" && <div className="sprint-orbit" />}

      {variant === "experiment" && (
        <svg
          className="figure-experiment"
          viewBox="0 0 360 220"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle
            cx="150"
            cy="96"
            r="62"
            fill="none"
            stroke="var(--display)"
            strokeWidth="1"
          />
          <rect
            x="162"
            y="64"
            width="110"
            height="110"
            fill="none"
            stroke="rgba(234, 242, 253, 0.65)"
            strokeWidth="1"
          />
          <polygon
            points="180,22 106,154 254,154"
            fill="none"
            stroke="rgba(142, 197, 252, 0.8)"
            strokeWidth="1"
          />
          <rect
            x="175"
            y="103"
            width="10"
            height="10"
            fill="var(--accent)"
            transform="rotate(45 180 108)"
          />
        </svg>
      )}

      {variant === "connect" && (
        <div className="figure-connect">
          <span className="conn-ring conn-ring-a" />
          <span className="conn-ring conn-ring-b" />
          <span className="conn-node" />
        </div>
      )}

      {variant === "learn" && (
        <div className="figure-learn">
          <span className="learn-bar learn-bar-1" />
          <span className="learn-bar learn-bar-2" />
          <span className="learn-bar learn-bar-3" />
          <span className="learn-node" />
        </div>
      )}

      <span className="sprint-word">{word}</span>
    </div>
  );
}
