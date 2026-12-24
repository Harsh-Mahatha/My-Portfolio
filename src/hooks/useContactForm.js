import { useState } from "react";

const successMessage = "Message sent successfully!";

export default function useContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (loading) return;
    if (!validateEmail(form.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }
    if (!captchaToken) {
      setStatus("Please complete reCAPTCHA.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, captchaToken }),
      });
      if (res.ok) {
        setStatus(successMessage);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("Failed to send message.");
      }
    } catch {
      setStatus("Failed to send message.");
    }
    setCaptchaToken("");
    setCaptchaReset(value => value + 1);
    setLoading(false);
  };

  return { form, loading, status, sent: status === successMessage, handleChange, handleSubmit,
    captchaReset, setCaptchaToken };
}
