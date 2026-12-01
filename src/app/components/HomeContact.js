"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "lucide-react";

export default function HomeContact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle");
  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = new FormData(form.current);
    const name = fields.get("name").trim();
    const message = fields.get("message").trim();
    if (!name) {
      form.current.elements.namedItem("name").focus();
      return;
    }
    const messageField = form.current.elements.namedItem("message");
    messageField.setCustomValidity(message ? "" : "Enter a message so we know how to help.");
    if (!message) {
      messageField.reportValidity();
      messageField.focus();
      return;
    }
    setStatus("sending");
    try {
      // The existing template uses firstname/lastname. Send the full name in
      // firstname so multi-part names stay intact without extra form fields.
      await emailjs.send("service_qfsc7ak", "template_yg3o6gc", {
        firstname: name,
        lastname: "",
        email: fields.get("email").trim(),
        organization: fields.get("organization").trim(),
        message,
      }, "iQOn9Wowuko5GvTQB");
      form.current.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  }
  return (
    <section id="contact" className="home-contact home-container" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 id="contact-title">What could<br />work better?</h2>
        <p>Tell us what’s slowing you down, what you’re planning, or where you’d like to go next.</p>
        <a href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</a>
        <a href="tel:+254727140583">+254 727 140 583</a>
        <p className="contact-address">Parkside Villas, Muthaiga North Road<br />Nairobi, Kenya</p>
      </div>
      <form ref={form} onSubmit={submit} className="home-contact-form" aria-busy={status === "sending"}>
        <label htmlFor="home-name">Name<input id="home-name" name="name" autoComplete="name" pattern=".*\S.*" title="Enter your name." required /></label>
        <label htmlFor="home-email">Email<input id="home-email" name="email" type="email" autoComplete="email" required /></label>
        <label htmlFor="home-organization">Organization <span>(optional)</span><input id="home-organization" name="organization" autoComplete="organization" /></label>
        <label htmlFor="home-message">Message<textarea id="home-message" name="message" rows={3} required onInput={(event) => event.currentTarget.setCustomValidity("")} /></label>
        <div className="form-submit">
          <button className="home-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send your message"}<ArrowUpRight size={18} aria-hidden="true" /></button>
          <p>By sending, you agree to our <a href="/privacypolicy">privacy policy</a>.</p>
        </div>
        <p role="status" aria-live="polite">{status === "sent" ? "Message sent. Our team will review your enquiry and reply to the email address you provided." : status === "error" ? "Your message could not be sent. Please try again or email us directly." : ""}</p>
      </form>
    </section>
  );
}
