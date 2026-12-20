import useContactForm from "../../hooks/useContactForm";

export default function ContactForm() {
  const { form, loading, status, handleChange, handleSubmit } = useContactForm();
  return <form onSubmit={handleSubmit}><h2>Send a Message</h2>
    {["name", "email", "subject", "message"].map(name => <div key={name}>
      <label htmlFor={name}>{name[0].toUpperCase() + name.slice(1)}</label>
      {name === "message" ? <textarea id={name} name={name} rows="5" value={form[name]} onChange={handleChange} required /> :
        <input id={name} name={name} autoComplete={name === "subject" ? "off" : name} spellCheck={name === "email" ? false : undefined} type={name === "email" ? "email" : "text"} value={form[name]} onChange={handleChange} required />}
    </div>)}
    <button className="button primary" disabled={loading}>{loading ? "Sending..." : "Send Message"}</button>
    <p role="status">{status}</p>
  </form>;
}
