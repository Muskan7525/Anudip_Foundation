
const memories = [
  {
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600",
    title: "Crazy Moments",
    text: "The moments when we couldn't stop laughing."
  },
  {
    image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=600",
    title: "Endless Fun",
    text: "Every little moment becomes a memory."
  },
  {
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600",
    title: "Forever Together",
    text: "No matter what, always by each other's side."
  }
];

function Memories() {
  return (
    <section className="memories" id="memories">
      <span className="tag">OUR LITTLE WORLD</span>
      <h2>Beautiful <span>Memories</span> 📸</h2>
      <p className="section-subtitle">
        A collection of happiness, laughter and friendship.
      </p>

      <div className="memory-grid">
        {memories.map((item, index) => (
          <div className="memory-card" key={index}>
            <img src={item.image} alt={item.title} />
            <div className="memory-info">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Memories;
