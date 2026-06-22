function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const whatsappMessage = `
Hello User,

Name: ${name}
Email: ${email}

Message:
${message}
`;

    const phoneNumber = "919625702007"; // apna WhatsApp number

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section className="contact-section">

      <h1 className="contact-title">
        📡 Contact Space Station
      </h1>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email : xyz@gmail.com"
          required
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Your Message"
          required
        />

        <button
          type="submit"
          className="launch-btn"
        >
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;