export function Gallery() {
  return (
    <dialog aria-labelledby="case-name">
      <div className="panel">
        <div className="actions">
          <div className="grouping"><i className="lemon" aria-hidden="true"></i><span id="group"></span></div>
          <button className="close control" aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4L20 20M20 4L4 20" fill="none" />
            </svg>
          </button>
        </div>
        <div className="presentation">
          <div className="viewer">
            <div id="view"></div>
            <div className="tools">
              <button className="prev control" aria-label="Previous slide">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 4h2v16H4zM20 4 8 12l12 8z" />
                </svg>
              </button>
              <span className="counter" aria-live="polite"></span>
              <div className="markers"></div>
              <button className="next control" aria-label="Next slide">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 4h2v16h-2zM4 4l12 8-12 8z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="info">
            <h2 id="case-name"></h2>
            <div className="body"></div>
            <button className="more">
              <span className="thumb"><img alt="" /></span
              ><span className="copy-next"><span className="flip">Next Project</span><strong></strong></span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
