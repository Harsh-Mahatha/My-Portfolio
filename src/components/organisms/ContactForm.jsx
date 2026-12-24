import { useRef } from "react";
import Postage from "../atoms/Postage";
import Recaptcha from "../atoms/Recaptcha";
import useContactForm from "../../hooks/useContactForm";
import useLetterMotion from "../../hooks/useLetterMotion";

export default function ContactForm() {
  const scope = useRef(null);
  const { form, loading, status, sent, handleChange, handleSubmit, captchaReset, setCaptchaToken } = useContactForm();
  const finish = useLetterMotion(scope, sent);

  return (
    <div className="correspondence">
      <div className="letter" ref={scope} onFocus={finish} onPointerDown={finish}>
        <form className="stationery" onSubmit={handleSubmit}>
          <Postage />
          <h2>Send a Message</h2>
          <div className="fields">
            {["name", "email", "subject", "message"].map(name => (
              <div key={name} className="entry">
                <label htmlFor={name}>{name[0].toUpperCase() + name.slice(1)}</label>
                {name === "message" ?
                  <textarea id={name} name={name} rows="4" maxLength={4000} value={form[name]} onChange={handleChange} required /> :
                  <input id={name} name={name} autoComplete={name === "subject" ? "off" : name}
                    spellCheck={name === "email" ? false : undefined} type={name === "email" ? "email" : "text"}
                    maxLength={{ name: 100, email: 254, subject: 200 }[name]}
                    value={form[name]} onChange={handleChange} required />}
              </div>
            ))}
          </div>
          <Recaptcha onToken={setCaptchaToken} resetKey={captchaReset} />
          <button className="button primary" disabled={loading}>
            {loading ? "Sending..." : "Send Message"} <span aria-hidden="true">↗</span>
          </button>
        </form>
        <div className="envelope" aria-hidden="true"><div className="flap" /></div>
        <div className="courier" aria-hidden="true"><div className="parrot" /><span className="parcel" /></div>
      </div>
      <p className="delivery-status" role="status">{status}</p>
    </div>
  );
}
