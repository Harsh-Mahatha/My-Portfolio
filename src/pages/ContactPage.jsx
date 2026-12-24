import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactForm from "../components/organisms/ContactForm";
import { holdForPreloader } from "../preloader";
import "./ContactPage.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactPage() {
  const scope = useRef(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      const entrance = gsap.from(".intro h1", { clipPath: "inset(0 0 100% 0)", y: 14, duration: .65, ease: "power3.out" });
      const landscape = scope.current.querySelector(".sunset");
      const scrollTrigger = { trigger: landscape, start: "top bottom", end: "clamp(bottom bottom)", scrub: .25 };
      gsap.from(".dusk", { yPercent: -10, ease: "none", scrollTrigger });
      gsap.from(".wildflowers", { yPercent: 68, ease: "none", scrollTrigger });
      return holdForPreloader(entrance);
    }, scope);
    return () => media.revert();
  }, { scope });

  return (
    <div ref={scope} className="post-office">
      <div className="intro wrap">
        <h1>Get In Touch</h1>
        <p>Have a web project in mind? Tell me what you’re building.</p>
      </div>
      <div className="contact spread wrap">
        <section>
          <h2>Contact Information</h2>
          <dl>
            <dt>Email</dt>
            <dd><a href="mailto:harshmahatha1847@gmail.com">harshmahatha1847@gmail.com</a></dd>
            <dt>Location</dt>
            <dd>New Delhi, India</dd>
            <dt>LinkedIn</dt>
            <dd><a href="https://www.linkedin.com/in/harshmahatha/" target="_blank" rel="noreferrer">Harsh Mahatha ↗</a></dd>
          </dl>
          <h3>What I'm Looking For</h3>
          <ul>
            <li>Web Development Opportunities</li>
            <li>Creative Team Collaborations</li>
            <li>Animated UI/UX Projects</li>
            <li>Agentic Coding Roles</li>
          </ul>
        </section>
        <ContactForm />
      </div>
      <div className="sunset" aria-hidden="true">
        <img className="dusk" src="/Images/valley/dusk.webp" alt="" />
        <img className="wildflowers" src="/Images/valley/flowers.webp" alt="" />
      </div>
    </div>
  );
}
