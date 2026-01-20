import { useState } from "react";
import "../styles/contact.css";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setStatus("Please enter your email.");
      return;
    }

    // Simulated form handling (replace with API later)
    setStatus("Thanks! You are subscribed 🎉");
    setEmail("");
  };

  return (
    <section className="contact">
      <div className="contact-overlay"></div>

      <div className="contact-content">
        <h1>
          Never Miss an <span>Event</span>
        </h1>

        <p>
          Sign up to get notified about upcoming events, exclusive presales,
          and special offers.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
          />
          <button type="submit">Subscribe</button>
        </form>

        {status && <span className="form-status">{status}</span>}
      </div>
    </section>
  );
};

export default Contact;
