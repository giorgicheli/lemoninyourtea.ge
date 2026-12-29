import { galleryData, mediaLabels } from './portfolio';

// Reserve each frame's original aspect ratio before the lazy image loads.
const dimensions = {
  6: [928, 1152],
  11: [1080, 1350],
  20: [1434, 1920],
  22: [1434, 1920],
  24: [1080, 1350],
  27: [1434, 1920],
  28: [1434, 1920],
  34: [1440, 1787],
  35: [1547, 1920],
  36: [1080, 1350],
  37: [1080, 1350],
  38: [1434, 1920],
  47: [1080, 1350],
  54: [1434, 1920],
};

export function FilmStrip({ collection, label }) {
  return (
    <div className="strip" data-strip="">
      <div className="film" role="group" aria-label={label}>
        {galleryData[collection].images.map((id) => {
          const [width, height] = dimensions[id];
          return (
            <button
              key={id}
              className="frame"
              data-open={collection}
              data-item={id}
              aria-label={`View ${mediaLabels[id]}`}
            >
              <span>
                <img
                  width={width}
                  height={height}
                  src={`media/${id}.webp`}
                  alt={mediaLabels[id]}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </button>
          );
        })}
      </div>
      <div className="film-controls">
        <button className="flip" data-step="-1">Prev</button>
        <span className="track"><i /></span>
        <button className="flip" data-step="1">Next</button>
      </div>
    </div>
  );
}
