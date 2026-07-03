import { useState } from "react";
import "./Contact.css";

function Contact() {

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        setSubmitted(true);
    };

    return (

        <div className="container py-5">

            {!submitted ? (

                <div className="contact-card">

                    <h2>Contact Us 🐾</h2>

                    <input
                        type="text"
                        placeholder="Your Name"
                        className="form-control mb-3"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="form-control mb-3"
                    />

                    <textarea
                        rows="5"
                        placeholder="Your Message"
                        className="form-control mb-3"
                    />

                    <button
                        className="contact-btn"
                        onClick={handleSubmit}
                    >
                        Send Message
                    </button>

                </div>

            ) : (

                <div className="success-card">

                    <div className="success-icon">
                        ✓
                    </div>

                    <h2>Message Sent!</h2>

                    <p>
                        Thank you for contacting us.
                        We'll get back to you soon.
                    </p>

                </div>

            )}

        </div>

    );
}

export default Contact;