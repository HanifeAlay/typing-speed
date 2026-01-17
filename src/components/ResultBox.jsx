import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { restartGame } from "../redux/typingSlice";
import "../style/Result.css";

function ResultBox({ variant = "compact" }) {
  const dispatch = useDispatch();

  const { correctCount, wrongCount, keystrokes, words, currentIndex } =
    useSelector((state) => state.typing);

  const totalTyped = correctCount + wrongCount;
  const accuracy =
    totalTyped === 0 ? 0 : Math.round((correctCount / totalTyped) * 100);

  return (
    <div className={`resultCard ${variant === "compact" ? "resultCard--compact" : ""}`}>
      <div className="resultCard__header">
        <h3 className="resultCard__title">Sonuçlar</h3>
        <span className="resultCard__badge">{accuracy}%</span>
      </div>

      <div className="resultCard__grid">
        <div className="resultCard__item resultCard__item--ok">
          <span className="resultCard__label">Doğru</span>
          <span className="resultCard__value">{correctCount}</span>
        </div>

        <div className="resultCard__item resultCard__item--bad">
          <span className="resultCard__label">Yanlış</span>
          <span className="resultCard__value">{wrongCount}</span>
        </div>

        <div className="resultCard__item">
          <span className="resultCard__label">Kelime</span>
          <span className="resultCard__value">{totalTyped}</span>
        </div>

        <div className="resultCard__item">
          <span className="resultCard__label">Tuş</span>
          <span className="resultCard__value">{keystrokes}</span>
        </div>
      </div>

      <div className="resultCard__footer">
        <p className="resultCard__hint">Tekrar denemek ister misin?</p>
        <button
          className="resultCard__btn"
          onClick={() => dispatch(restartGame())}
        >
          Restart’a bas 🚀
        </button>
      </div>
    </div>
  );
}

export default ResultBox;
