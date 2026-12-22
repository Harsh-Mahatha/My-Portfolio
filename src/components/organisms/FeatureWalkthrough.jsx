const chapters = {
  "online-invoicing": [["Billing", 2], ["Inventory & customers", 5], ["Behind the scenes", 8]],
  "Nuxt-ecommerce": [["The catalog", 2], ["Shopping cart", 3], ["Account & checkout", 8]],
  Dimension: [["Color", 3], ["Surfaces", 4], ["Interaction", 7]],
  "bazaar-broker": [["The battle", 1], ["Deck building", 3], ["Testing a strategy", 6]],
  "escape-ai": [["Conversation", 4], ["Character behavior", 6], ["The room", 8]],
  "car-racing": [["The city", 2], ["Behind the wheel", 4], ["Race conditions", 6]],
  "platformer-2d": [["Gameplay", 3], ["Level design", 4], ["Development", 5]],
};

export default function FeatureWalkthrough({ project }) {
  const scenes = chapters[project.id];
  if (!scenes) return <section><h2>Key Features</h2><ul>{project.keyFeatures.map(f => <li key={f}>{f}</li>)}</ul></section>;
  return (
    <section className="walkthrough">
      <h2>Key Features</h2>
      <div className="feature-scenes">
        {scenes.map(([title, end], i) => (
          <section className="feature-scene" key={title}>
            <img src={`/Images/features/${project.id}-${i}.webp`} width="960" height="540" loading="lazy"
              alt={`${project.title} demonstration — ${title}`} />
            <div>
              <p className="meta">0{i+1} / 03</p>
              <h3>{title}</h3>
              <ul>{project.keyFeatures.slice(scenes[i-1]?.[1] ?? 0, end).map(f => <li key={f}>{f}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
