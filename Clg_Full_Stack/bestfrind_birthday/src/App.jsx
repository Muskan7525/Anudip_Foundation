
import { useState } from "react";
import "./App.css";
import OpeningCelebration from "./components/OpeningCelebration";

const SECRET_CODE = "1201";

const memories = [
  {
    image: "/assets/photos/photo1.jpg",
    title: "Our First Memory",
    message: "Some moments stay forever. ❤️",
  },
  {
    image: "/assets/photos/photo2.jpg",
    title: "Crazy Times",
    message: "The laughs we will never forget! 😂",
  },
  {
    image: "/assets/photos/photo3.jpg",
    title: "Best Moments",
    message: "Every moment with you is special. 💗",
  },
  {
    image: "/assets/photos/photo4.jpg",
    title: "Forever Friends",
    message: "Here's to a thousand more memories!",
  },
  {
    image: "/assets/photos/photo5.jpg",
    title: "My Favourite Human",
    message: "Lucky to have you in my life. 🫶",
  },
];

const gifts = [
  {
    emoji: "💝",
    title: "A Little Reminder",
    message: "You are one of the best things that ever happened to me.",
  },
  {
    emoji: "🌷",
    title: "A Flower For You",
    message: "May your life always bloom with happiness.",
  },
  {
    emoji: "🎂",
    title: "Birthday Wish",
    message: "May every dream of yours come true. Happy Birthday!",
  },
];

function App() {
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  const [activeMemory, setActiveMemory] = useState(null);
  const [activeGift, setActiveGift] = useState(null);

  const [letterOpen, setLetterOpen] = useState(false);
  const [hearts, setHearts] = useState(0);
  const [collected, setCollected] = useState([]);
  const [birthdayDone, setBirthdayDone] = useState(false);

  const unlock = () => {
    if (code === SECRET_CODE) {
      setUnlocked(true);
      setError("");
    } else {
      setError("Oops! Wrong code. Try again 💗");
    }
  };

  const collectHeart = (id) => {
    if (!collected.includes(id)) {
      setCollected([...collected, id]);
      setHearts(hearts + 1);
    }
  };

  // LOCK SCREEN
  if (!unlocked) {
    return (
      <main className="lock-screen">

        <OpeningCelebration />

        <div className="stars">
          ✦　 ·　 ✧　 ·　 ✦　 ·　 ✧
        </div>

        <div className="lock-card">
          <p className="small-label">
            A SPECIAL SURPRISE FOR YOU
          </p>

          <h1>
            Happy Birthday <span>♡</span>
          </h1>

          <p className="script">
            Dear Priya 💗
          </p>

          <div className="lock-icon">🎁</div>

          <h3>Enter Your Secret Code</h3>

          <p className="muted">
            A little surprise is waiting inside...
          </p>

          <input
            type="password"
            value={code}
            maxLength={8}
            placeholder="Enter secret code"
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && unlock()}
          />

          <button className="gold-btn" onClick={unlock}>
            Unlock My Surprise ✨
          </button>

          {error && <p className="error">{error}</p>}

          <div className="tiny-hearts">
            ♥　♡　♥
          </div>
        </div>

        <p className="bottom-note">
          Made with endless love ❤️
        </p>
      </main>
    );
  }

  // MAIN BIRTHDAY WEBSITE
  return (
    <main>

      <OpeningCelebration />

      {/* NAVBAR */}
      <header className="topbar">
        <a href="#home" className="brand">
          For Priya ♡
        </a>

        <a href="#story" className="top-link">
          Our Story ↓
        </a>
      </header>

      {/* WELCOME SECTION */}
      <section className="welcome" id="home">
        <div className="stars">
          ✦　✧　·　✦　·　✧　✦
        </div>

        <p className="small-label">
          TODAY IS ALL ABOUT YOU
        </p>

        <h1>
          Happy Birthday <span>♥</span>
        </h1>

        <p className="script">
          Dear Priya, my favourite person!
        </p>

        <p className="welcome-text">
          Some people make life beautiful just by being in it.
          You're one of them. 💗

          <br /><br />

          You deserve all the happiness in the world!
        </p>

        <a href="#balloons" className="gold-btn">
          Let's Begin ✨
        </a>

        <div className="scroll-hint">
          SCROLL TO EXPLORE ↓
        </div>
      </section>

      {/* MEMORY BALLOONS */}
      <section className="section balloons-section" id="balloons">
        <p className="small-label">
          A LITTLE TRIP DOWN MEMORY LANE
        </p>

        <h2>
          Memory <span>Balloons</span> 🎈
        </h2>

        <p className="muted">
          Click each balloon to reveal a hidden memory.
        </p>

        <div className="balloon-grid">
          {memories.map((memory, index) => (
            <button
              className="balloon"
              key={index}
              onClick={() => setActiveMemory(memory)}
              aria-label={`Open memory ${index + 1}`}
            >
              <span>🎈</span>
              {/* <img src={memory.image} alt={memory.title} /> */}
              <small>♡</small>
            </button>
          ))}
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="section gallery-section" id="gallery">
        <p className="small-label">
          LITTLE MOMENTS, BIG MEMORIES
        </p>

        <h2>
          Our <span>Gallery</span> 📸
        </h2>

        <p className="muted">
          Every picture has a story to tell.
        </p>

        <div className="gallery-grid">
          {memories.map((memory, index) => (
            <button
              className="photo-card"
              key={index}
              onClick={() => setActiveMemory(memory)}
            >
              <img
                src={memory.image}
                alt={memory.title}
              />

              <span>{memory.title} ♡</span>
            </button>
          ))}
        </div>

        {/* VIDEO */}
        <div className="video-card">
          <p className="small-label">
            A MOVING MEMORY
          </p>

          <h3>Our Little Video Moment 🎬</h3>

          <video controls playsInline>
            <source
              src="/assets/videos/memory1.mp4"
              type="video/mp4"
            />

            Your browser does not support video.
          </video>
        </div>
      </section>

      {/* FRIENDSHIP LETTER */}
      <section className="section letter-section" id="letter">
        <p className="small-label">
          WORDS FROM MY HEART
        </p>

        <h2>
          A Letter <span>For You</span> 💌
        </h2>

        <p className="muted">
          There's something I want you to read.
        </p>

        <div
          className="envelope"
          onClick={() => setLetterOpen(!letterOpen)}
        >
          <div className="envelope-icon">
            {letterOpen ? "💌" : "✉️"}
          </div>

          <h3>
            {letterOpen
              ? "With Love, Always"
              : "A Letter Waiting For You"}
          </h3>

          <button className="outline-btn">
            {letterOpen ? "Close Letter ↑" : "Open My Letter ↓"}
          </button>
        </div>

        {letterOpen && (
          <div className="letter-paper">
            <p className="script">
              Dear Priya,
            </p>

            <p>
              Happy Birthday! ❤️

              <br /><br />

              Who knew that two girls from the same college
              and same class would become friends at coaching!

              <br /><br />

              Our friendship started in 2024, and I'm so
              grateful that we met.

              <br /><br />

              Thank you for every laugh, every conversation
              and every little memory.

              <br /><br />

              I hope you always smile, achieve everything
              you dream of and never forget how special you are.

              <br /><br />

              No matter where life takes us, you'll always
              be my favourite person.

              <br /><br />

              Forever your bestie! 🫶
            </p>

            <p className="script signature">
              With Lots of Love ♡
            </p>
          </div>
        )}
      </section>

      {/* MUSIC */}
      <section className="music-section">
        <p className="small-label">
          A SONG FOR YOU
        </p>

        <h2>
          Our Little <span>Melody</span> 🎵
        </h2>

        <p className="muted">
          Play this song while exploring our memories.
        </p>

        <div className="music-card">
          <div className="music-art">♫</div>

          <div>
            <h3>Our Special Song</h3>

            <p>Just For You ❤️</p>

            <audio controls>
              <source
                src="/assets/music/birthday.mp3"
                type="audio/mpeg"
              />
            </audio>
          </div>
        </div>
      </section>

      {/* FRIENDSHIP TIMELINE */}
      <section className="section story-section" id="story">
        <p className="small-label">
          FROM THEN TO NOW
        </p>

        <h2>
          Our <span>Story</span> ✨
        </h2>

        <div className="timeline">

          <div className="timeline-item">
            <span>2024 💗</span>

            <h3>The Day We Became Friends</h3>

            <p>
              Same college, same class, but our friendship
              started at coaching!
            </p>
          </div>

          <div className="timeline-item">
            <span>2025 🌸</span>

            <h3>Growing Closer</h3>

            <p>
              More laughter, more craziness and more memories.
            </p>
          </div>

          <div className="timeline-item">
            <span>2026 ⭐</span>

            <h3>Still Going Strong</h3>

            <p>
              So many memories and many more to come!
            </p>
          </div>

          <div className="timeline-item">
            <span>Forever ♾️</span>

            <h3>Always Best Friends</h3>

            <p>
              Our friendship is one of my favourite stories.
            </p>
          </div>

        </div>
      </section>

      {/* CONSTELLATION */}
      <section className="constellation">
        <p className="small-label">
          WRITTEN IN THE STARS
        </p>

        <h2>Our Little Constellation ✦</h2>

        <p>
          Some connections are simply written in the stars.
        </p>

        <div className="star-map">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>

          <svg viewBox="0 0 300 190">
            <path
              d="M35 45 L120 20 L220 75 L165 150 L65 130 L35 45"
              fill="none"
              stroke="#d7b777"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          </svg>
        </div>
      </section>

      {/* MYSTERY GIFTS */}
      <section className="section gifts-section">
        <p className="small-label">
          A FEW LITTLE SURPRISES
        </p>

        <h2>
          Mystery <span>Gifts</span> 🎁
        </h2>

        <p className="muted">
          Open each gift to see what's inside.
        </p>

        <div className="gift-grid">
          {gifts.map((gift, index) => (
            <button
              className="gift"
              key={index}
              onClick={() => setActiveGift(gift)}
            >
              <span>🎁</span>
              <small>Open me!</small>
            </button>
          ))}
        </div>
      </section>

      {/* HEART GAME */}
      <section className="section heart-section">
        <p className="small-label">
          A LITTLE GAME FOR YOU
        </p>

        <h2>
          Collect <span>10 Hearts</span> 💗
        </h2>

        <p className="muted">
          Tap the hearts to collect them all!
        </p>

        <h3>{hearts}/10 Hearts Collected</h3>

        <div className="heart-grid">
          {Array.from({ length: 10 }, (_, index) => (
            <button
              key={index}
              className={
                collected.includes(index)
                  ? "heart collected"
                  : "heart"
              }
              onClick={() => collectHeart(index)}
              disabled={collected.includes(index)}
            >
              {collected.includes(index) ? "💖" : "♡"}
            </button>
          ))}
        </div>

        {hearts === 10 && (
          <p className="success-message">
            You Collected All My Love! 💕
          </p>
        )}
      </section>

      {/* FINAL BIRTHDAY WISH */}
      <section className="final-section">
        <p className="small-label">
          ONE LAST THING
        </p>

        <h1>
          Happy Birthday <span>♥</span>
        </h1>

        <h2>Priya! 🎂</h2>

        <p>
          You deserve all the happiness in the universe.
          Thank you for being YOU!
        </p>

        <button
          className="gold-btn"
          onClick={() => setBirthdayDone(!birthdayDone)}
        >
          {birthdayDone
            ? "A Big Hug For You! 🤗"
            : "Send a Birthday Hug 💗"}
        </button>

        {birthdayDone && (
          <h2 className="hug">
            Sending You the Biggest Hug! 🫂
          </h2>
        )}
      </section>

      <footer>
        Made with love, just for you ❤️
      </footer>

      {/* MEMORY POPUP */}
      {activeMemory && (
        <div
          className="modal"
          onClick={() => setActiveMemory(null)}
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setActiveMemory(null)}
            >
              ×
            </button>

            <img
              src={activeMemory.image}
              alt={activeMemory.title}
            />

            <h2>{activeMemory.title}</h2>

            <p>{activeMemory.message}</p>

            <button
              className="gold-btn"
              onClick={() => setActiveMemory(null)}
            >
              Close ♡
            </button>
          </div>
        </div>
      )}

      {/* GIFT POPUP */}
      {activeGift && (
        <div
          className="modal"
          onClick={() => setActiveGift(null)}
        >
          <div
            className="gift-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setActiveGift(null)}
            >
              ×
            </button>

            <div className="gift-emoji">
              {activeGift.emoji}
            </div>

            <h2>{activeGift.title}</h2>

            <p>{activeGift.message}</p>

            <button
              className="gold-btn"
              onClick={() => setActiveGift(null)}
            >
              Aww! 💗
            </button>
          </div>
        </div>
      )}

    </main>
  );
}

export default App;
