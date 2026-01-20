import React from "react";
import "../styles/events.css";

const EventCard = ({
  tag = "Concert",
  artist = "Various Artists",
  title = "Event title",
  date = "Mar 2, 2026",
  time = "6:00 AM",
  location = "Venue, City",
  price = "300 ETB",
  image = "https://images.unsplash.com/photo-1508973374-93e5e0a1c7f0?auto=format&fit=crop&w=1200&q=80",
}) => {
  return (
    <article className="event-card" role="article" aria-label={title} id="events">
      <div className="card-media">
        <img src={image} alt={title} loading="lazy" />
        <span className="card-badge">{tag}</span>
      </div>

      <div className="card-content">
        <p className="card-artist">{artist}</p>
        <h3 className="card-title">{title}</h3>

        <ul className="card-meta">
          <li className="meta-item">
            <span className="meta-icon" aria-hidden>📅</span>
            <span>{date} · {time}</span>
          </li>
          <li className="meta-item">
            <span className="meta-icon" aria-hidden>📍</span>
            <span>{location}</span>
          </li>
        </ul>

        <div className="card-bottom">
          <div className="card-price">
            <small className="price-label">From</small>
            <strong className="price-amount">{price}</strong>
          </div>
          <button className="btn-get" aria-label={`Get tickets for ${title}`}>Get Tickets</button>
        </div>
      </div>
      
      <div className="card-media">
        <img src={image} alt={title} loading="lazy" />
        <span className="card-badge">{tag}</span>
      </div>

      <div className="card-content">
        <p className="card-artist">{artist}</p>
        <h3 className="card-title">{title}</h3>

        <ul className="card-meta">
          <li className="meta-item">
            <span className="meta-icon" aria-hidden>📅</span>
            <span>{date} · {time}</span>
          </li>
          <li className="meta-item">
            <span className="meta-icon" aria-hidden>📍</span>
            <span>{location}</span>
          </li>
        </ul>

        <div className="card-bottom">
          <div className="card-price">
            <small className="price-label">From</small>
            <strong className="price-amount">{price}</strong>
          </div>
          <button className="btn-get" aria-label={`Get tickets for ${title}`}>Get Tickets</button>
        </div>
      </div>
      
    </article>
  );
};

export default EventCard;