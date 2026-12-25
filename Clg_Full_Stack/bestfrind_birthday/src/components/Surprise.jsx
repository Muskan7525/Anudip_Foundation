
import { useState } from "react";

function Surprise() {
  const [show, setShow] = useState(false);

  return (
    <section className="surprise" id="surprise">
      <span className="tag">ONE LAST THING</span>
      <h2>Ready for a little surprise? 🎁</h2>
      <p>I have something special to tell you...</p>

      <button
        className="primary-btn"
        onClick={() => setShow(!show)}
      >
        {show ? "Hide Surprise 💗" : "Open Your Surprise 🎀"}
      </button>

      {show && (
        <div className="surprise-message">
          <div className="big-heart">💖</div>
          <h2>You're My Forever Bestie!</h2>
          <p>
            Wherever life takes us, you'll always
            have a special place in my heart.
          </p>
          <h3>Love you loads! 🫶</h3>
        </div>
      )}
    </section>
  );
}

export default Surprise;
