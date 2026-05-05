function Contact() {
  return (
    <div className="section">
      <h1>Contact Us</h1>

      <div className="form">
        <input placeholder="Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button>Send</button>
      </div>
    </div>
  );
}

export default Contact;