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
        <div className="figure-experiment">
          <span className="exp-ring exp-ring-1" />
          <span className="exp-ring exp-ring-2" />
          <span className="exp-ring exp-ring-3" />
          <span className="exp-node" />
        </div>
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
