import ContactForm from "../components/organisms/ContactForm";

export default function ContactPage() {
  return <><div className="intro"><h1>Get In Touch</h1><p>Have a web project in mind? Tell me what you’re building.</p></div>
    <div className="contact spread"><section><h2>Contact Information</h2>
      <dl><dt>Email</dt><dd><a href="mailto:harshmahatha1847@gmail.com">harshmahatha1847@gmail.com</a></dd>
      <dt>Location</dt><dd>New Delhi, India</dd><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/harshmahatha/" target="_blank" rel="noreferrer">Harsh Mahatha ↗</a></dd></dl>
      <h3>What I'm Looking For</h3><ul><li>Web Development Opportunities</li><li>Creative Team Collaborations</li><li>Animated UI/UX Projects</li><li>Agentic Coding Roles</li></ul>
    </section><ContactForm /></div></>;
}
