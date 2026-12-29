export function Navigation() {
  return (
    <header>
      <a href="#home" className="mark" aria-label="Lemon in Your Tea, home"
        ><i className="lemon" aria-hidden="true"></i
      ></a>
      <nav id="menu" aria-label="Portfolio">
        <a href="#my-background" className="flip">About Me</a><a href="#my-work" className="flip">My Work</a
        ><a href="#projects" className="flip">Projects</a
        ><a href="#ai-creativity" className="flip">AI Creativity</a
        ><a href="#contact" className="flip">Contact</a>
      </nav>
      <button className="toggle" aria-label="Menu" aria-controls="menu" aria-expanded="false">
        <i></i><i></i>
      </button>
    </header>
  );
}
