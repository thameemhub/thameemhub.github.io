export function Heading({ lines }: { lines: string[] }) {
  return (
    <h2 className="section-title">
      {lines.map((line, i) => (
        <span className="line" key={line}>
          {i === 0 ? (
            <span className="line-inner">{line}</span>
          ) : (
            <em className="line-inner">{line}</em>
          )}
        </span>
      ))}
    </h2>
  );
}
