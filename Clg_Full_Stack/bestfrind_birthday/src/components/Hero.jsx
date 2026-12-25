
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="tag">A LITTLE WEBSITE FOR YOU ✨</span>

        <h1>
          Life is better<br />
          with <span>you</span> in it!
        </h1>

        <p>
          Some people make life special.
          And you're one of those people.
        </p>

        <a href="#memories" className="primary-btn">
          Explore our friendship ♡
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700"
          alt="Friends together"
        />
        <div className="floating-heart">💗</div>
        <div className="floating-star">✨</div>
      </div>
    </section>
  );
}

export default Hero;
