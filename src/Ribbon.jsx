export function Ribbon({ topics }) {
  return (
    <div className="ribbon" aria-label={topics.join(', ')}>
      <div className="moving" aria-hidden="true">
        {/* Three copies keep the ribbon filled as the first one moves off screen. */}
        {[0, 1, 2].map((copy) => (
          <div key={copy}>
            {topics.map((topic) => <span key={topic}>{topic}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
