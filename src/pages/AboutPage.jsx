import { useRef } from "react";
import { Sprig, TrailSegment } from "../components/atoms/Botanical";
import Experience from "../components/molecules/Experience";
import { skills } from "../data/skills";
import useAboutMotion from "../hooks/useAboutMotion";
import "./AboutPage.css";

const education = [
  ["2021–2025", "Bachelor of Technology", "Computer Science Engineering · JEMTEC, Greater Noida"],
  ["2020", "Senior Secondary Education", "BMVB-ASMA"],
  ["2018", "Secondary Education", "BMVB-ASMA"],
];

export default function AboutPage() {
  const scope = useRef(null);
  useAboutMotion(scope);
  return (
    <div className="about" ref={scope}>
      <div className="valley-track">
        <div className="about-opening">
          <div className="intro">
            <h1>About Me</h1>
            <p>I’m a full stack developer in New Delhi. I got here by making games.</p>
          </div>
          <div className="valley-print" aria-hidden="true">
            <img src="/Images/valley/valley.webp" alt="" />
            <img className="pixels" src="/Images/valley/pixels.webp" alt="" />
          </div>
        </div>
      </div>
      <section className="spread essay">
        <h2>My Story</h2>
        <div>
          <p>A love of games led me to coding. My first complete game, Captain Cliffs, began with a simple question. Could I make a jump feel as good as it did in Super Mario? I learned pixel art, animated a character and built a world one tile at a time.</p>
          <p>In January 2025, my manager asked me to build a web-based tracker for The Bazaar. Working on Bazaar Broker, I discovered that I loved building for the web just as much as I loved making games.</p>
          <p>My professional web development journey began at Admiral India in September 2025, when I joined as an SDE intern. I went on to a frontend traineeship at WebReinvent, where I built a Nuxt 4 storefront covering the entire shopping experience, from browsing products to checking out. Today, I’m building XLChess, bringing that same curiosity to everything from the database to the chessboard.</p>
        </div>
      </section>
      <div className="journey">
        <TrailSegment />
        <Experience />
        <section className="spread">
          <h2>Education</h2>
          <div>
            {education.map(([date, title, school]) => (
              <article className="record" key={date}>
                <Sprig />
                <span className="meta">{date}</span>
                <div><h3>{title}</h3><p>{school}</p></div>
              </article>
            ))}
          </div>
        </section>
        <section className="spread skills">
          <h2>Technical Skills</h2>
          <div>
            {Object.entries(skills).map(([group, list]) => (
              <div className="record" key={group}>
                <strong>{group}</strong><p>{list.join(" / ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="spread">
          <Sprig flower />
          <h2>Achievements</h2>
          <div>
            <h3>Co-author, research publication</h3>
            <p>We tested an OpenAI-powered model in Unity to explore how a game character could adapt its responses to a player. Hinweis Research’s Control System and Signal Processing conference accepted our paper.</p>
            <a href="http://cssp.thehinweis.com/2024/" target="_blank" rel="noreferrer">CSSP Conference ↗</a>
          </div>
        </section>
      </div>
    </div>
  );
}
