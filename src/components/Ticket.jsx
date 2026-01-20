import { useState, useEffect } from 'react';
import '../styles/ticket.css';

const Ticket = ({ event, onBack }) => { // Add onBack prop
  // Default data
  const defaultEvent = {
    artist: 'Various Artists',
    title: 'Great Ethiopian Run Festival',
    date: 'Mar 2, 2026',
    time: '6:00 AM',
    location: 'Meskel Square, Addis Ababa',
    capacity: '12,000 attendees',
    price: 'ETB 320',
    basePrice: 320,
    description: 'Join us for an unforgettable night of music and entertainment at Meskel Square. Experience Various Artists\'s incredible performance live with thousands of fans in Addis Ababa.\n\nThis event promises to be one of the most memorable nights of the year, featuring world-class production, stunning visuals, and an atmosphere that will leave you wanting more. Don\'t miss your chance to be part of this extraordinary experience.'
  };

  const eventData = event || defaultEvent;
  const descriptionParagraphs = eventData.description.split('\n\n');

  // State for ticket selection
  const [selectedTicket, setSelectedTicket] = useState('regular');
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState([]);

  // News articles data
  const newsArticles = [
    {
      id: 1,
      title: 'Ethiopian Music Scene: A Year in Review',
      excerpt: 'Looking back at the most influential artists and performances of 2025.',
      date: 'Jan 15, 2026',
      category: 'Music News'
    },
    {
      id: 2,
      title: 'Top 10 Upcoming Festivals in Ethiopia',
      excerpt: 'From cultural celebrations to music festivals, here\'s what to watch for.',
      date: 'Jan 10, 2026',
      category: 'Festivals'
    },
    {
      id: 3,
      title: 'Interview: The Rise of Addis Ababa Jazz Collective',
      excerpt: 'An exclusive interview with the band members about their journey.',
      date: 'Jan 5, 2026',
      category: 'Artist Spotlight'
    },
    {
      id: 4,
      title: 'Venue Spotlight: Meskel Square Through The Years',
      excerpt: 'The history and transformation of Addis Ababa\'s most iconic venue.',
      date: 'Dec 28, 2025',
      category: 'Venues'
    }
  ];

  // Extract base price from event data
  const getBasePrice = () => {
    if (eventData.basePrice) {
      return eventData.basePrice;
    } else if (eventData.price) {
      const match = eventData.price.match(/(\d+)/);
      return match ? parseInt(match[1]) : 320;
    }
    return 320;
  };

  const basePrice = getBasePrice();

  // Ticket types with prices
  const ticketTypes = [
    {
      id: 'regular',
      name: 'Regular',
      price: basePrice,
      status: 'available',
      displayPrice: `${basePrice} ETB`
    },
    {
      id: 'vip',
      name: 'VIP',
      price: basePrice * 2,
      status: 'available',
      displayPrice: `${basePrice * 2} ETB`
    },
    {
      id: 'vvip',
      name: 'VVIP',
      price: basePrice * 4,
      status: 'sold-out',
      displayPrice: `${basePrice * 4} ETB`
    }
  ];

  // Handle ticket selection
  const handleSelectTicket = (ticketId) => {
    const ticket = ticketTypes.find(t => t.id === ticketId);
    if (ticket.status === 'available') {
      setSelectedTicket(ticketId);
      updateCart(ticketId, quantity);
    }
  };

  // Handle quantity change
  const handleQuantityChange = (change) => {
    const newQuantity = Math.max(1, quantity + change);
    setQuantity(newQuantity);
    updateCart(selectedTicket, newQuantity);
  };

  // Update cart based on selection
  const updateCart = (ticketId, qty) => {
    const ticket = ticketTypes.find(t => t.id === ticketId);
    if (ticket.status === 'available') {
      const newCartItems = Array(qty).fill({
        name: ticket.name,
        price: ticket.price,
        displayPrice: `${ticket.price} ETB`
      });
      setCartItems(newCartItems);
    } else {
      setCartItems([]);
    }
  };

  // Calculate total
  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
  };

  // Initialize cart on first render
  useEffect(() => {
    updateCart(selectedTicket, quantity);
  }, []);

  return (
    <div className="ticket-container">
      {/* Back Button at the top */}
      <div className="ticket-back-button-container">
        <button className="ticket-back-button" onClick={onBack} aria-label="Go back to events">
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg><a href="./Hero.jsx">Back to Events</a>
        </button>
      </div>

      {/* Background Image with Gradient Overlay */}
      <div className="ticket-bg-overlay">
        <div 
          className="ticket-bg-image"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'
          }}
        />
      </div>
      
      <div className="ticket-content-wrapper">
        <div className="ticket-content">
          
          {/* Header Section - Centered at top */}
          <header className="ticket-header">
            <div className="header-background">
              <h1 className="event-artist">{eventData.artist}</h1>
              <h2 className="event-title">{eventData.title}</h2>
            </div>
          </header>

          {/* Event Details */}
          <div className="event-details-section">
            <div className="detail-item">
              <span className="detail-label">Date</span>
              <span className="detail-value">{eventData.date}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Time</span>
              <span className="detail-value">{eventData.time}</span>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Venue</span>
              <div className="detail-value">
                <div>{eventData.location}</div>
              </div>
            </div>
            
            <div className="detail-item">
              <span className="detail-label">Capacity</span>
              <span className="detail-value">{eventData.capacity}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="section-divider"></div>

          {/* Two Column Layout */}
          <div className="two-column-layout">
            
            {/* Left Column: Ticket Selection */}
            <div className="left-column">
              <section className="ticket-section">
                <h3 className="section-heading">Select Tickets</h3>
                
                <div className="ticket-types">
                  {ticketTypes.map((ticket) => (
                    <div 
                      key={ticket.id}
                      className={`ticket-type-card ${selectedTicket === ticket.id ? 'selected' : ''} ${ticket.status === 'sold-out' ? 'disabled' : ''}`}
                      onClick={() => ticket.status !== 'sold-out' && handleSelectTicket(ticket.id)}
                      style={{ cursor: ticket.status !== 'sold-out' ? 'pointer' : 'not-allowed' }}
                    >
                      <div className="ticket-type-header">
                        <span className="ticket-name">{ticket.name}</span>
                        <span className="ticket-price">{ticket.displayPrice}</span>
                      </div>
                      <div className={`ticket-status ${ticket.status === 'available' ? 'available' : 'sold-out'}`}>
                        {ticket.status === 'available' ? 'Available' : 'Sold Out'}
                      </div>
                      {selectedTicket === ticket.id && ticket.status === 'available' && (
                        <div className="ticket-selected-indicator">✓ Selected</div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Quantity Selector */}
                {ticketTypes.find(t => t.id === selectedTicket)?.status === 'available' && (
                  <div className="quantity-selector">
                    <div className="quantity-label">Quantity</div>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity-value">{quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                {/* Cart Items */}
                {cartItems.length > 0 && (
                  <div className="cart-section">
                    <div className="cart-items">
                      {cartItems.map((item, index) => (
                        <div key={index} className="cart-item">
                          <span className="cart-item-name">{item.name} × 1</span>
                          <span className="cart-item-total">{item.displayPrice}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="cart-total">
                      <span className="total-label">Total</span>
                      <span className="total-amount">{calculateTotal()} ETB</span>
                    </div>
                  </div>
                )}

                {/* Buy Tickets Button */}
                {cartItems.length > 0 && (
                  <button className="btn-primary">
                    Buy {quantity} {quantity === 1 ? 'Ticket' : 'Tickets'} ({calculateTotal()} ETB)
                  </button>
                )}
                
              </section>
            </div>

            {/* Right Column: News */}
            <div className="right-column">
              <section className="news-section">
                <h3 className="section-heading">Latest News</h3>
                
                <div className="news-articles">
                  {newsArticles.map((article) => (
                    <div key={article.id} className="news-article-card">
                      <div className="news-article-header">
                        <span className="news-category">{article.category}</span>
                        <span className="news-date">{article.date}</span>
                      </div>
                      <h4 className="news-title">{article.title}</h4>
                      <p className="news-excerpt">{article.excerpt}</p>
                      <button className="news-read-more">Read More →</button>
                    </div>
                  ))}
                </div>
                
                <div className="news-view-all">
                  <button className="btn-secondary">View All News</button>
                </div>
              </section>
            </div>

          </div>

          {/* About Section - Full width below */}
          <section className="about-section">
            <h3 className="section-heading">About This Event</h3>
            <div className="about-content">
              {descriptionParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            
            <div className="action-buttons">
              <button className="btn-secondary">Save Event</button>
              <button className="btn-secondary">Share</button>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Ticket;