import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Events from './components/Events';
import Contact from './components/Contact';
import News from "./components/news";
import Footer from './components/Footer';
import Ticket from './components/Ticket';

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showTicket, setShowTicket] = useState(false);

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setShowTicket(true);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToEvents = () => {
    setShowTicket(false);
    setSelectedEvent(null);
  };

  return (
    <div className="App">
      <Navbar />
      
      {showTicket ? (
        <>
          <div style={{ padding: '20px 28px', background: '#000' }}>
            <button 
              onClick={handleBackToEvents}
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.1)';
              }}
            >
              ← Back to Events
            </button>
          </div>
          <Ticket event={selectedEvent} />
        </>
      ) : (
        <>
          <Hero />
          <Events onSelectEvent={handleSelectEvent} />
        </>
      )}
      <News/>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;