export function Projects() {
  return (
    <section id="projects" className="projects" data-palette="leaf">
      <h2 className="display reveal">Projects</h2>
      <div className="project-grid">
        <div className="rulings" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <button data-open="anouki" className="project garden reveal">
          <span className="cover"
            ><video
              muted
              loop
              playsInline
              preload="none"
              aria-label="ANOUKI × Home Gallery"
              poster="media/p4.jpg"
              data-src="media/v4.mp4"
            ></video></span
          ><span className="caption"
            ><span>ANOUKI × Home Gallery</span><i className="plus" aria-hidden="true"></i
          ></span>
        </button>
        <button data-open="moodo" className="project table reveal">
          <span className="cover"
            ><img
              width="736"
              height="1308"
              src="media/43.webp"
              alt="Red chili peppers and a checkered tablecloth"
              loading="lazy"
              decoding="async" /></span
          ><span className="caption"><span>MOODO</span><i className="plus" aria-hidden="true"></i></span>
        </button>
        <button data-open="social-media" className="project land reveal">
          <span className="cover"
            ><img
              width="1680"
              height="1120"
              src="media/23.webp"
              alt="Mtatsminda funicular"
              loading="lazy"
              decoding="async" /></span
          ><span className="caption"
            ><span>Social Media Content</span><i className="plus" aria-hidden="true"></i
          ></span>
        </button>
        <button data-open="e-commerce" className="project commerce reveal">
          <span className="cover"
            ><img
              width="1680"
              height="945"
              src="media/49.webp"
              alt="Coca-Cola"
              loading="lazy"
              decoding="async" /></span
          ><span className="caption"
            ><span>E-commerce Website Content</span><i className="plus" aria-hidden="true"></i
          ></span>
        </button>
      </div>
      <div className="holiday" data-palette="berry">
        <div className="pair">
          <div className="feature">
            <button
              className="frame reveal"
              data-open="redberry"
              data-item="53"
              aria-label="View REDBERRY, red sequins and cherries"
            >
              <span
                ><img
                  width="1535"
                  height="1920"
                  src="media/53.webp"
                  alt="REDBERRY, red sequins and cherries"
                  loading="lazy"
                  decoding="async"
              /></span>
            </button>
            <h3 className="reveal">REDBERRY</h3>
          </div>
          <div>
            <h3 className="reveal">New Year<br /><em>Creative Campaign</em></h3>
            <p className="reveal">
              I reimagined REDBERRY’s New Year social media presence through a creative visual concept
              that blends festive aesthetics, brand identity, and contemporary design.
            </p>
            <p className="reveal">
              My approach was to move beyond traditional holiday visuals and create something
              distinctive, playful, and visually engaging, transforming the New Year spirit into a
              fresh brand storytelling experience.
            </p>
          </div>
        </div>
        <div className="jewels">
          <button
            className="frame reveal"
            data-open="redberry"
            data-item="17"
            aria-label="View Red horse and silver jewelry"
          >
            <span
              ><img
                width="1535"
                height="1920"
                src="media/17.webp"
                alt="Red horse and silver jewelry"
                loading="lazy"
                decoding="async"
            /></span></button
          ><button
            className="frame reveal"
            data-open="redberry"
            data-item="0"
            aria-label="View Candy cane and rings"
          >
            <span
              ><img
                width="1535"
                height="1920"
                src="media/0.webp"
                alt="Candy cane and rings"
                loading="lazy"
                decoding="async"
            /></span></button
          ><button
            className="frame reveal"
            data-open="redberry"
            data-item="13"
            aria-label="View Christmas record"
          >
            <span
              ><img
                width="1535"
                height="1920"
                src="media/13.webp"
                alt="Christmas record"
                loading="lazy"
                decoding="async"
            /></span></button
          ><button
            className="frame reveal"
            data-open="redberry"
            data-item="55"
            aria-label="View Red candle and jewelry"
          >
            <span
              ><img
                width="1535"
                height="1920"
                src="media/55.webp"
                alt="Red candle and jewelry"
                loading="lazy"
                decoding="async"
            /></span>
          </button>
        </div>
        <div className="season">
          <h3 className="reveal">Seasonal<br />Product<br /><em>Storytelling</em></h3>
          <button
            className="frame reveal"
            data-open="seasonal"
            data-item="v3"
            aria-label="View Seasonal product storytelling"
          >
            <span
              ><video
                muted
                loop
                playsInline
                preload="none"
                aria-label="Seasonal product storytelling"
                poster="media/p3.jpg"
                data-src="media/v3.mp4"
              ></video
            ></span></button
          ><button data-open="seasonal" className="eyebrow flip">Watch this GIF</button>
        </div>
      </div>
    </section>
  );
}
