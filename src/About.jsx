export function About() {
  return (
    <section id="my-background" className="about">
      <div className="lead">
        <h2 className="sr-only">About Me</h2>
        <p className="read serif">
          I'm a Digital Marketing & E-commerce Manager with a passion for creative direction, visual
          storytelling, and brand development. My work sits at the intersection of strategy and
          creativity, from building brand identities and developing digital campaigns to creating
          visual concepts, AI-powered imagery, and engaging content.
        </p>
      </div>
      <div className="poster" data-palette="fire">
        <div className="petal" data-speed=".17"></div>
        <div className="petal other" data-speed="-.13"></div>
        <div className="photo-anchor" data-speed=".055">
          <button
            className="frame poster-image reveal"
            data-open="lemons"
            data-item="3"
            aria-label="View Sunlit lemons"
          >
            <span
              ><img
                width="735"
                height="490"
                src="media/3.webp"
                alt="Sunlit lemons"
                fetchPriority="high" /><img
                width="735"
                height="490"
                alt=""
                src="media/3.webp"
                className="color-layer"
            /></span>
          </button>
        </div>
        <h2 className="display reveal">My<br />Background</h2>
        <p className="punch reveal">Creative strategy, digital experiences & visual storytelling.</p>
      </div>
      <div className="motif" data-palette="shell">
        <svg className="draw" aria-hidden="true" viewBox="0 0 1324 608" fill="none">
          <path
            className="closed"
            d="M361 204 H718 L361 468 L4 204 Z"
            pathLength="1"
            data-start="0"
            data-span="0.45"
          />
          <path
            className="closed"
            d="M361 97 H718 L361 361 L4 97 Z"
            pathLength="1"
            data-start="0.1"
            data-span="0.45"
          />
          <path
            className="closed"
            d="M361 4 H718 L361 268 L4 4 Z"
            pathLength="1"
            data-start="0.2"
            data-span="0.45"
          />
          <path className="" d="M361 4 V468" pathLength="1" data-start="0.48" data-span="0.36" />
          <path
            className="round"
            d="M721 303a299 299 0 1 0 598 0a299 299 0 1 0 -598 0Z"
            pathLength="1"
            data-start="0.33"
            data-span="0.54"
          />
        </svg>
        <div
          className="ribbon"
          aria-label="Brand storytelling, Creative direction, Content strategy, Photo &amp; video production, Social content, Product features, Campaign creation"
        >
          <div className="moving" aria-hidden="true">
            <div>
              <span>Brand storytelling</span><span>Creative direction</span
              ><span>Content strategy</span><span>Photo &amp; video production</span
              ><span>Social content</span><span>Product features</span><span>Campaign creation</span>
            </div>
            <div>
              <span>Brand storytelling</span><span>Creative direction</span
              ><span>Content strategy</span><span>Photo &amp; video production</span
              ><span>Social content</span><span>Product features</span><span>Campaign creation</span>
            </div>
            <div>
              <span>Brand storytelling</span><span>Creative direction</span
              ><span>Content strategy</span><span>Photo &amp; video production</span
              ><span>Social content</span><span>Product features</span><span>Campaign creation</span>
            </div>
          </div>
        </div>
      </div>
      <div className="orbits">
        <div className="orbit big" data-speed=".10">
          <button
            className="frame orb-img reveal"
            data-open="lemons"
            data-item="31"
            aria-label="View Yellow flower"
          >
            <span
              ><img
                width="1079"
                height="1617"
                src="media/31.webp"
                alt="Yellow flower"
                loading="lazy"
                decoding="async"
            /></span>
          </button>
        </div>
        <div className="orbit small" data-speed="-.12">
          <p>
            I enjoy exploring each brand's unique personality and translating it into a distinctive
            visual language. With experience working across luxury, lifestyle, fashion, and
            international brands, I believe great marketing is about more than visibility. It’s about
            creating an identity people connect with.
          </p>
        </div>
      </div>
      <div className="statements">
        <div className="saying reveal">
          <h3>Beyond the<br /><em>Ordinary.</em></h3>
          <p>Where creativity, strategy and technology meet.</p>
        </div>
        <button
          className="frame slice reveal"
          data-open="lemons"
          data-item="50"
          aria-label="View Lemon segments"
        >
          <span
            ><img
              width="736"
              height="981"
              src="media/50.webp"
              alt="Lemon segments"
              loading="lazy"
              decoding="async"
          /></span>
        </button>
        <div className="saying reveal">
          <h3>Art of<br /><em>Communication.</em></h3>
          <p>Building brands through ideas, aesthetics and meaningful experiences.</p>
        </div>
      </div>
    </section>
  );
}
