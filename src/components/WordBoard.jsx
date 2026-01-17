import React from 'react'
import { useSelector } from 'react-redux'
import '../style/Word.css'

function WordBoard() {
  // Reduxtan stat çekiyoruz 
  const { words, currentIndex, wordResults } = useSelector ((state) => state.typing);

  return (
    <div className='board'>
      {words.map((word, idx) => {
        const result = wordResults[idx];

        // Aktif kelimemi ?
        const isActive = idx === currentIndex;

        const classes = [
          "board__word",
          isActive ? "is-active" : "",
          result === "correct" ? "is-correct" : "",
          result === "wrong" ? "is-wrong" : "",
        ].join (" ");
        return (
          <span key={`${word}-${idx}`} className={classes}>
            {word}
          </span>
        );
      })}
    </div>
  );
}

export default WordBoard
