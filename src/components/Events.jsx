import '../styles/events.css';

const Events = ({ onSelectEvent }) => { // Add this prop
const events = [
  {
    id: 1,
    type: 'Concert',
    artist: 'Addis Ababa Jazz Collective',
    title: 'Ethiopian Jazz Night - Mulatu Asatke Tribute',
    date: 'Feb 15, 2026',
    time: '8:00 PM',
    location: 'Millennium Hall, Addis Ababa',
    image: '/jazz-concert.jpg',
    price: 'ETB 450',
    capacity: '5,000 attendees',
    description: 'Join us for an unforgettable night of music and entertainment at Millennium Hall.'
  },
  {
    id: 2,
    type: 'Festival',
    artist: 'Various Artists',
    title: 'Great Ethiopian Run Festival',
    date: 'Mar 2, 2026',
    time: '6:00 AM',
    location: 'Meskel Square, Addis Ababa',
    image: '/festival-run.jpg',
    price: 'ETB 320',
    capacity: '12,000 attendees',
    description: 'Experience the Great Ethiopian Run with thousands of participants.'
  },
  {
    id: 3,
    type: 'Concert',
    artist: 'Teddy Afro',
    title: 'Teddy Afro Live in Concert',
    date: 'Mar 20, 2026',
    time: '7:00 PM',
    location: 'National Stadium, Addis Ababa',
    image: '/teddy-afro.jpg',
    price: 'ETB 890',
    capacity: '25,000 attendees',
    description: 'Experience Teddy Afro\'s incredible performance live with thousands of fans.'
  },
  {
    id: 4,
    type: 'Theatre',
    artist: 'National Theatre Group',
    title: 'Traditional Ethiopian Play',
    date: 'Apr 5, 2026',
    time: '6:30 PM',
    location: 'National Theatre, Addis Ababa',
    image: '/ethiopian-play.jpg',
    price: 'ETB 400',
    capacity: '2,000 attendees',
    description: 'A cultural evening showcasing Ethiopian drama and storytelling.'
  },
  {
    id: 5,
    type: 'Concert',
    artist: 'Gigi',
    title: 'Gigi Live Performance',
    date: 'Apr 18, 2026',
    time: '8:00 PM',
    location: 'Friendship Park, Addis Ababa',
    image: '/gigi-concert.jpg',
    price: 'ETB 500',
    capacity: '10,000 attendees',
    description: 'Enjoy Gigi\'s soulful voice under the stars.'
  },
  {
    id: 6,
    type: 'Festival',
    artist: 'Various Artists',
    title: 'Cultural Dance Festival',
    date: 'May 1, 2026',
    time: '4:00 PM',
    location: 'Unity Park, Addis Ababa',
    image: '/dance-festival.jpg',
    price: 'ETB 350',
    capacity: '8,000 attendees',
    description: 'Celebrate Ethiopia\'s diverse dance traditions with performers from across the country.'
  }
];


  return (
    <section className="events-section" id="events">
      <div className="events-inner">
        <div className="events-header">
          <div>
            <h1 className="events-title">
              Upcoming <span>Events</span>
            </h1>
            <p className="events-sub">
              Don't miss out on these amazing experiences
            </p>
          </div>
          <a href="#view-all" className="events-viewall">
            View All Events →
          </a>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="card-media">
                <img 
                  src={event.image} 
                  alt={event.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    // Fallback images
                    if (event.type === 'Festival') {
                      e.target.src = 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
                    } else if (event.artist === 'Teddy Afro') {
                      e.target.src = 'https://images.unsplash.com/photo-1569498318979-4b9150e04365?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                    } else {
                      e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
                    }
                  }}
                />
                <div className="card-badge">{event.type}</div>
              </div>
              
              <div className="card-content">
                <p className="card-artist">{event.artist}</p>
                <h2 className="card-title">{event.title}</h2>
                
                <ul className="card-meta">
                  <li className="meta-item">
                    <span className="meta-icon">📅</span>
                    <span>{event.date}</span>
                  </li>
                  <li className="meta-item">
                    <span className="meta-icon">🕒</span>
                    <span>{event.time}</span>
                  </li>
                  <li className="meta-item">
                    <span className="meta-icon">📍</span>
                    <span>{event.location}</span>
                  </li>
                </ul>
                
                <div className="card-bottom">
                  <div className="card-price">
                    <span className="price-label">From</span>
                    <span className="price-amount">{event.price}</span>
                  </div>
                  <button 
                    className="btn-get"
                    onClick={() => onSelectEvent(event)} // Call the prop function
                    aria-label={`Get tickets for ${event.artist}`}
                  >
                    Get Tickets
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;