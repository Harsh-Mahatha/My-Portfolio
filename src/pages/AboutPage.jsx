import Experience from "../components/molecules/Experience";
import { skills } from "../data/skills";

export default function AboutPage() {
  return <><div className="intro"><h1>About Me</h1><p>I’m a full stack developer in New Delhi. I got here by making games.</p></div>
    <section className="spread"><h2>My Story</h2><div><p>My first complete game began with a simple question. Could I make a jump feel as good as it did in Super Mario? Captain Cliffs gave me a reason to learn pixel art, animate a character and fit a level together one tile at a time.</p>
    <p>Games eventually led me to the web. On Bazaar Broker, the C# logic I knew from Unity had to make sense to a player using a React interface. At WebReinvent, that same attention went into the details of a storefront. Today I lead the team behind XLChess, where a player’s next move depends on work that stretches from the database to the board.</p></div></section>
    <Experience full />
    <section className="spread"><h2>Education</h2><div>{[["2021–2025", "Bachelor of Technology", "Computer Science Engineering · JEMTEC, Greater Noida"], ["2020", "Senior Secondary Education", "BMVB-ASMA"], ["2018", "Secondary Education", "BMVB-ASMA"]].map(([date, title, school]) => <article className="record" key={date}><span className="meta">{date}</span><div><h3>{title}</h3><p>{school}</p></div></article>)}</div></section>
    <section className="spread"><h2>Technical Skills</h2><div>{Object.entries(skills).map(([group, list]) => <div className="record" key={group}><strong>{group}</strong><p>{list.join(" / ")}</p></div>)}</div></section>
    <section className="spread"><h2>Achievements</h2><div><h3>Co-author, research publication</h3><p>We tested an OpenAI-powered model in Unity to explore how a game character could adapt its responses to a player. Hinweis Research’s Control System and Signal Processing conference accepted our paper.</p><a href="http://cssp.thehinweis.com/2024/" target="_blank" rel="noreferrer">CSSP Conference ↗</a></div></section></>;
}
