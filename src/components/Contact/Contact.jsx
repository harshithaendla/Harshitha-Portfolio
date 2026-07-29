import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">
        <p>
          Feel free to reach out if you'd like to work together or just say
          hello!
        </p>

        <div className="contact-info">
          <p>
            <strong>Email:</strong> harshitha@gmail.com
          </p>

          <p>
            <strong>Phone:</strong> +91 8309390244
          </p>

          <p>
            <strong>Location:</strong> Bangalore, India
          </p>
        </div>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;