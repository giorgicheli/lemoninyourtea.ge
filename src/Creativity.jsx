import { FilmStrip } from './FilmStrip';
import { Ribbon } from './Ribbon';

export function Creativity() {
  return (
    <section id="ai-creativity" className="ai" data-palette="lemon">
      <div className="ai-top">
        <div data-speed=".07">
          <button
            className="frame reveal"
            data-open="concepts"
            data-item="27"
            aria-label="View Teacups and wildflowers"
          >
            <span
              ><img
                width="1434"
                height="1920"
                src="media/27.webp"
                alt="Teacups and wildflowers"
                loading="lazy"
                decoding="async"
            /></span>
          </button>
        </div>
        <h2 className="display reveal">AI <em>Creativity</em></h2>
      </div>
      <div className="lead smaller">
        <p className="serif read">
          Exploring AI-driven creativity through visual storytelling, experimental concepts, and
          innovative imagery blending technology with artistic vision to bring ideas to life.
        </p>
      </div>
      <div className="pair">
        <button
          className="frame reveal"
          data-open="concepts"
          data-item="22"
          aria-label="View Flowers and teacups"
        >
          <span
            ><img
              width="1434"
              height="1920"
              src="media/22.webp"
              alt="Flowers and teacups"
              loading="lazy"
              decoding="async"
          /></span>
        </button>
        <div>
          <p className="reveal">
            I develop creative concepts by combining research, visual inspiration, storytelling, and
            AI experimentation.
          </p>
          <p className="reveal">
            From the initial idea to the final visual, I transform abstract thoughts into distinctive
            creative directions, exploring new aesthetics, moods, and possibilities.
          </p>
        </div>
      </div>
      <div className="motif second">
        <svg className="draw" aria-hidden="true" viewBox="0 0 1324 608" fill="none">
          <path className="closed" d="M6 4H655L330 578Z" pathLength="1" data-start="0" data-span="0.58" />
          <path
            className="round"
            d="M655 301a188 188 0 1 0 376 0a188 188 0 1 0 -376 0Z"
            pathLength="1"
            data-start="0.04"
            data-span="0.51"
          />
          <path
            className="round"
            d="M799 301a188 188 0 1 0 376 0a188 188 0 1 0 -376 0Z"
            pathLength="1"
            data-start="0.22"
            data-span="0.51"
          />
          <path
            className="round"
            d="M943 301a188 188 0 1 0 376 0a188 188 0 1 0 -376 0Z"
            pathLength="1"
            data-start="0.04"
            data-span="0.51"
          />
          <path
            className=""
            d="M330 578 L845 113 L1131 489"
            pathLength="1"
            data-start="0.32"
            data-span="0.6"
          />
        </svg>
        <Ribbon topics={['AI Creativity', 'Product Photography', 'Creative Posters']} />
      </div>
      <div className="photos" data-palette="cream">
        <div className="intro-strip">
          <h3 className="reveal">AI-powered Product<br /><em>Photography</em></h3>
          <p className="reveal">
            AI-powered product photography for e-commerce and websites, creating refined, realistic
            visuals that highlight product details and elevate brand presentation.
          </p>
        </div>
        <FilmStrip collection="photography" label="Product Photography" />
      </div>
      <div className="posters" data-palette="leaf">
        <div className="intro-strip">
          <h3 className="reveal">Creative <em>Posters</em></h3>
          <p className="reveal">
            AI-powered creative posters and social media visuals, combining bold concepts, artistic
            direction, and distinctive aesthetics to capture attention and strengthen brand identity.
          </p>
        </div>
        <FilmStrip collection="posters" label="Creative Posters" />
      </div>
    </section>
  );
}
