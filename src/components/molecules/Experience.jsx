import { experience } from "../../data/experience";
import { Sprig } from "../atoms/Botanical";

export default function Experience() {
  return (
    <section id="experience" className="spread career">
      <div className="chapter"><h2>Experience</h2></div>
      <div>
        {[...experience].reverse().map(role => (
          <article className="role" key={role.duration}>
            <Sprig flower={role.position === "Full Stack Developer"} />
            <p className="meta">{role.duration}</p>
            <h3>{role.position}</h3>
            <p className="company">{role.company}</p>
            <p>{role.description}</p>
            <ul>{role.achievements.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
