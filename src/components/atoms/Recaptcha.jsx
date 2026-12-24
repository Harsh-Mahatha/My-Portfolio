import { useEffect, useRef, useState } from "react";

let scriptPromise;
function loadRecaptcha() {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      window.portfolioRecaptchaReady = () => resolve(window.grecaptcha);
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js?onload=portfolioRecaptchaReady&render=explicit";
      script.async = true;
      script.onerror = () => { scriptPromise = undefined; script.remove(); reject(new Error("Unavailable")); };
      document.head.append(script);
    });
  }
  return scriptPromise;
}

export default function Recaptcha({ onToken, resetKey }) {
  const container = useRef(null);
  const widget = useRef(null);
  const [error, setError] = useState(false);
  const [scale, setScale] = useState(1);
  const sitekey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / 304));
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let active = true;
    const host = document.createElement("div");
    container.current.querySelector(".captcha-widget").append(host);
    if (sitekey) loadRecaptcha().then(api => {
      if (!active) return;
      widget.current = api.render(host, {
        sitekey, size: "normal", theme: "light",
        callback: token => { if (active) { setError(false); onToken(token); } },
        "expired-callback": () => { if (active) onToken(""); },
        "error-callback": () => { if (active) { onToken(""); setError(true); } },
      });
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; widget.current = null; host.remove(); };
  }, [sitekey, onToken]);
  useEffect(() => {
    if (widget.current !== null) window.grecaptcha?.reset(widget.current);
  }, [resetKey]);
  return <div className="contact-captcha">
    <div ref={container} className="captcha-space" style={{ height: 78 * scale }}>
      <div className="captcha-widget" style={{ transform: `scale(${scale})` }} />
    </div>
    {(!sitekey || error) && <p role="alert">Verification is unavailable. Please reload or contact me by email.</p>}
  </div>;
}
