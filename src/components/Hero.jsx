import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero" id="#">
      <div className="overlay" />

      <div className="hero-content">
        <span className="badge">✨ Your Entertainment Destination</span>

        <h1>
          Discover Amazing <span>Events</span>
          <br />& Get Your Tickets
        </h1>

        <p>
          Your one-stop hub for entertainment news, live events,
          and seamless ticket purchasing. Never miss a moment.
        </p>

        <div className="hero-buttons">
          <button className="primary" type="date"><i class="uil uil-calendar">Explore Events</i></button>
          <button className="secondary">Latest News →</button>
        </div>

        <div className="stats">
          <div>
            <h3>500+</h3>
            <span>Events</span>
          </div>
          <div>
            <h3>100K+</h3>
            <span>Tickets Sold</span>
          </div>
          <div>
            <h3>50+</h3>
            <span>Venues</span>
          </div>
        </div>
      </div>
    </section>
  );
}
