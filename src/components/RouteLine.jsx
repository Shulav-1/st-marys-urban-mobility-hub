// The recurring "route line" signature element. See index.css for the
// visual treatment; kept as a component so every page uses one markup
// source rather than repeating three <span>s everywhere.
export default function RouteLine() {
  return (
    <div className="route-line" role="presentation" aria-hidden="true">
      <span className="dot" />
    </div>
  );
}
