import "../styles/news.css";

const News = () => {
  return (
    <section className="news-section" id="news">
      <div className="news-header">
        <div>
          <h2>
            Latest <span>News</span>
          </h2>
          <p>Stay updated with the entertainment world</p>
        </div>
        <a href="#" className="all-news">
          All News →
        </a>
      </div>

      <div className="news-card">
        <div className="news-image">
          <img src="https://images.unsplash.com/photo-1619229725920-ac8b63b0631a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Concert"/>
        </div>

        <div className="news-content">
          <span className="category">Music</span>

          <h3>
            Teddy Afro Announces Massive Stadium Tour Across Ethiopia
          </h3>

          <p className="description">
            The legendary Ethiopian artist reveals plans for his biggest tour
            yet, promising to visit 10 cities with an all-new production that
            celebrates Ethiopian heritage and modern sounds. e released his debut album Abugida in 2001, quickly gaining national fame. His 2005 album Yasteseryal cemented his reputation, with politically charged songs that resonated deeply with Ethiopians but also drew government scrutiny, leading to censorship and even imprisonment. Despite these challenges, Teddy Afro continued to produce music that celebrates Ethiopia’s history and unity, becoming one of the country’s most influential and beloved artists.
          </p>

          <div className="news-footer">
            <span className="date">Jan 15, 2026 • 4 min read</span>
            <a href="#" className="read-more">
              Read More →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
