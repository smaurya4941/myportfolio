import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

const fields = [
  { name: "from_name", label: "Name", type: "text", autoComplete: "name" },
  { name: "from_email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

const labelClass = "mb-2 block text-sm font-medium text-text";
const inputClass =
  "w-full rounded-[10px] border border-white/20 bg-page px-4 py-2.5 text-base text-text transition-colors hover:border-white/35";

const ContactForm = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        'service_nhs79u3',
        'template_phly94l',
        form.current,
        'WR6FMIaER5nd-jwuB'
      )
      .then(() => {
        setStatus("Message sent successfully.");
        form.current.reset();
      })
      .catch((error) => {
        console.error("Email error:", error);
        setStatus("Failed to send message. Please try again.");
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="rise slab space-y-5 rounded-2xl p-5 md:p-7">
      {fields.map(({ name, label, ...input }) => (
        <div key={name}>
          <label htmlFor={name} className={labelClass}>{label}</label>
          <input id={name} name={name} className={inputClass} required {...input} />
        </div>
      ))}

      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea id="message" name="message" rows="5" className={inputClass} required />
      </div>

      <button
        type="submit"
        className="h-12 cursor-pointer rounded-[10px] bg-accent px-5 text-[15px] font-semibold text-on-accent transition-colors hover:bg-accent-hover"
      >
        Send message
      </button>

      <p role="status" className="text-sm text-soft empty:hidden">{status}</p>
    </form>
  );
};

export default ContactForm;
