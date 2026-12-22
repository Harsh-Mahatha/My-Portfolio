const entries = [
  {
    title: "A love of games",
    body: "A love of games led me to coding. My first complete game, Captain Cliffs, began with a simple question. Could I make a jump feel as good as it did in Super Mario? I learned pixel art, animated a character and built a world one tile at a time.",
  },
  {
    title: "Discovering the web",
    body: "In January 2025, my manager asked me to build a web-based tracker for The Bazaar. Working on Bazaar Broker, I discovered that I loved building for the web just as much as I loved making games.",
  },
  {
    title: "Career shift",
    body: "My professional web development journey began at Admiral India in September 2025, when I joined as an SDE intern. I went on to a frontend traineeship at WebReinvent, where I built a Nuxt 4 storefront covering the entire shopping experience, from browsing products to checking out.",
  },
  {
    title: "Building XLChess",
    body: "Today, I’m building XLChess, bringing that same curiosity to everything from the database to the chessboard.",
  },
];

export default function StoryJournal() {
  return (
    <section className="spread journal" aria-labelledby="story-heading">
      <h2 id="story-heading">My Story</h2>
      <div className="journal-pages">
        {entries.map(({ title, body }, index) => (
          <article className="journal-page" key={title} style={{ "--index": index }}>
            <div className="journal-paper">
              <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
              <p>{body}</p>
              <div className="specimen" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
