import { chapters } from "../../data/chapters";
import "./CareerOpening.css";

export default function CareerOpening() {
  return (
    <section className="valley" aria-labelledby="identity">
      <div className="landscape">
        <div className="identity">
          <div className="occupation">Full Stack<br /><i>Developer</i></div>
          <p>React.js / Vue.js / Node.js / PostgreSQL</p>

        </div>
        <img className="painting sky" src="/Images/valley/valley.webp" alt="" fetchPriority="high" />
        <h1 id="identity"><span>Harsh Mahatha</span></h1>
        <img className="painting peaks" src="/Images/valley/valley.webp" alt="" />
        <div className="cedar" aria-hidden="true">
          <img className="ridge-left" src="/Images/valley/ridge.webp" alt="" />
          <img className="ridge-right" src="/Images/valley/ridge.webp" alt="" />
        </div>
        <img className="branch" src="/Images/valley/bough.webp" alt="" />
        <img className="flowers" src="/Images/valley/flowers.webp" alt="" fetchPriority="low" />
        <div className="story">
          {chapters.map(({ date, title, body }) => (
            <article key={date}>
              <p className="date">{date}</p>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
          <div className="reading-progress" aria-hidden="true" />
        </div>
        <a className="cue" href="#origins">Scroll through my story ↓</a>
      </div>
      <div id="origins" />
    </section>
  );
}
