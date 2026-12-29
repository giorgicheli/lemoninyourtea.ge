export function LoadingScreen() {
  return (
    <div id="loading" aria-hidden="true">
      <div className="meter">
        <svg viewBox="0 0 202 202">
          <circle cx="101" cy="101" r="99" />
          <circle className="progress" pathLength="1" cx="101" cy="101" r="99" />
        </svg>
        <div className="signature">
          <i className="lemon" aria-hidden="true"></i><span>Lemon in Your <em>Tea.</em></span>
        </div>
      </div>
    </div>
  );
}
