import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ClipLoader } from "react-spinners";
import Icon from "./Icon.jsx";
import { useApplicationContext } from "../hooks/useApplicationContext.js";
import { trackEvent } from "../utils/analytics.js";
import "../styles/Contact.scss";

const SENT_MESSAGE = "push successful. message delivered to origin.";
const STATUS_DURATION = 6000; // ms the result stays on screen
const SEND_THROTTLE = 15000; // ms between two sends (EmailJS rejects faster ones)

const Contact = () => {
  const { username } = useApplicationContext();
  const [contactToggle, setContactToggle] = useState(false);
  const [typedName, setTypedName] = useState(null); // null: use the saved name
  const [formData, setFormData] = useState({ email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const serviceID = import.meta.env.VITE_EMAIL_SERVICE_ID;
  const templateID = import.meta.env.VITE_EMAIL_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;

  const name = typedName ?? username;

  const handleChange = (e) => {
    const { name: field, value } = e.target;
    if (field === "name") setTypedName(value);
    else setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Real visitors never see the "website" field; a filled one is a bot, which gets a fake success
    if (e.currentTarget.elements.website.value) {
      setStatusMessage(SENT_MESSAGE);
      return;
    }

    setLoading(true);

    emailjs
      .send(
        serviceID,
        templateID,
        { name, ...formData },
        { publicKey, limitRate: { throttle: SEND_THROTTLE } },
      )
      .then(() => {
        trackEvent("contact_submit", { outcome: "sent" });
        setStatusMessage(SENT_MESSAGE);
        setTypedName(null);
        setFormData({ email: "", message: "" });
      })
      .catch(() => {
        trackEvent("contact_submit", { outcome: "failed" });
        setStatusMessage("push rejected. please try again in a moment.");
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setStatusMessage(""), STATUS_DURATION);
      });
  };

  return (
    <div className="contact" data-form-open={`${contactToggle}`}>
      <button
        type="button"
        className="contact-label"
        data-form-open={`${contactToggle}`}
        aria-expanded={contactToggle}
        aria-controls="contact-panel"
        onClick={() => setContactToggle((prev) => !prev)}
      >
        <span className="contact-label__text p2">contact</span>
        <span className={`icon arrow-icon ${contactToggle ? "rotated" : ""}`} aria-hidden="true">
          <Icon name="arrow_drop_down" />
        </span>
      </button>

      <div
        id="contact-panel"
        className={`contact-form ${contactToggle ? "open" : ""}`}
        inert={!contactToggle}
      >
        <div className="contact-form-content">
          <p className="p1">let's get in touch</p>

          <form onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="contact-name">
              name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="name"
              autoComplete="name"
              value={name}
              onChange={handleChange}
              required
            />

            <label className="visually-hidden" htmlFor="contact-email">
              email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label className="visually-hidden" htmlFor="contact-message">
              message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <input
              className="contact-trap"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <ClipLoader size={16} color="#ffffff" />
                  &nbsp; pushing to origin...
                </>
              ) : (
                <>
                  push
                  <span className="icon" aria-hidden="true">
                    <Icon name="send" />
                  </span>
                </>
              )}
            </button>
          </form>

          <p className="status-message" role="status">
            {statusMessage}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
