
import { useEffect, useState } from "react";
import "./OpeningCelebration.css";

function OpeningCelebration() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="celebration-screen">
      <h1>Happy Birthday Priya! ❤️</h1>

      <div className="celebration-cake">
        <div className="candles">
          <span>🕯️</span>
          <span>🕯️</span>
          <span>🕯️</span>
        </div>
        🎂
      </div>

      <div className="party-balloon b1">🎈</div>
      <div className="party-balloon b2">🎈</div>
      <div className="party-balloon b3">🎈</div>
      <div className="party-balloon b4">🎈</div>
      <div className="party-balloon b5">🎈</div>

      <div className="party-popper p1">🎉</div>
      <div className="party-popper p2">🎊</div>
      <div className="party-popper p3">🥳</div>

      <div className="party-message">
        A day as special as you! ✨
      </div>

      <div className="confetti confetti-one">✨ 🎊 🎉 💗 ✨</div>
      <div className="confetti confetti-two">🎉 💛 ✨ 🎊 💖</div>
    </div>
  );
}

export default OpeningCelebration;
