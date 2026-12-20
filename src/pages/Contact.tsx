import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "opening">("idle");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(values.email))
      next.email = "Please enter a valid email address.";
    if (!values.subject.trim()) next.subject = "Please enter a subject.";
    if (!values.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("opening");
    const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
    window.location.href = `mailto:vamshidhardawoor644@gmail.com?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("idle");
  };

  const fieldProps = (name: keyof typeof values) => ({
    value: values[name],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => setValues({ ...values, [name]: event.target.value }),
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Get in touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let's Build Something <em>Amazing</em>
          </motion.h1>
          <p>
            Have a role, project, or idea in mind? I'd be happy to hear about
            it.
          </p>
        </div>
      </section>
      <section className="section contact-section">
        <div className="container contact-layout">
          <motion.aside
            className="contact-info"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span>Contact information</span>
            <h2>Start a conversation.</h2>
            <p>I typically respond through email.</p>
            <a href="mailto:vamshidhardawoor644@gmail.com">
              <div className="contact-icon">
                <Mail />
              </div>
              <div>
                <small>Email</small>
                <strong>vamshidhardawoor644@gmail.com</strong>
              </div>
            </a>
            <div className="contact-row">
              <div className="contact-icon">
                <MapPin />
              </div>
              <div>
                <small>Location</small>
                <strong>Hyderabad, India</strong>
              </div>
            </div>
            <div className="contact-socials">
              <span>Profiles</span>
              <b className="profile-icon">
                <a
                  href="https://github.com/vamshi7941"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  <FaGithub /> Github
                </a>
              </b>
              <b className="profile-icon">
                <a
                  href="https://www.linkedin.com/in/vamshidharonline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  <FaLinkedin /> LinkedIn
                </a>
              </b>
            </div>
          </motion.aside>
          <motion.form
            className="contact-form"
            onSubmit={submit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="form-row">
              <label>
                Name
                <input
                  name="name"
                  placeholder="Your name"
                  {...fieldProps("name")}
                />
                {errors.name && <small id="name-error">{errors.name}</small>}
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  {...fieldProps("email")}
                />
                {errors.email && <small id="email-error">{errors.email}</small>}
              </label>
            </div>
            <label>
              Subject
              <input
                name="subject"
                placeholder="Project or opportunity"
                {...fieldProps("subject")}
              />
              {errors.subject && (
                <small id="subject-error">{errors.subject}</small>
              )}
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={6}
                placeholder="Tell me about your idea..."
                {...fieldProps("message")}
              />
              {errors.message && (
                <small id="message-error">{errors.message}</small>
              )}
            </label>
            <button
              className="button button-primary form-button"
              type="submit"
              disabled={status === "opening"}
            >
              {status === "opening" ? "Opening email…" : "Send Message"}
              <Send size={18} />
            </button>
            <p className="form-note">
              Submitting opens your configured email application. No data is
              stored on this website.
            </p>
          </motion.form>
        </div>
      </section>
    </>
  );
}
