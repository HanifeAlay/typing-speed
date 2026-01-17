import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { startGame, updateTypedValue, addKeystrokes, submitWord, restartGame, } from '../redux/typingSlice';
import '../style/Typing.css'

function TypingBar() {
  const dispatch = useDispatch ();

  const { typeValue, status, timeLeft } = useSelector ((state) => state.typing);

  // input değişince çalış
  const handleChange = (e) => {
    // ilk karakter geldiğinde oyun başlasın
    if (status === "idle") {
      dispatch(startGame());
    }

    // input değerini Reduxa yaz
    dispatch(updateTypedValue(e.target.value));
  };

  // klavyeden tuşa basınca çalışır
  const handleKeyDown = (e) => {
    // oyun bittiyse bişey yapma 
    if (status === "finished")
      return;

    // her tuşta sayı artsın
    dispatch(addKeystrokes());

    // kelimeyi kontrol state
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        dispatch(submitWord());
      }
    };

    // restart butonu
    const handleRestart = () => {
      dispatch(restartGame());
    };

    const disabled = status === "finished" || timeLeft === 0;

  return (
    <div className='typingBar'>
      <input
        className='typingBar__input'
        type='text'
        placeholder={status === "idle" ? "Başlamak için yaz..." : "Yaz ve Space ile gönder"}
        value={typeValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />

      <button className='typingBar__btn' onClick={handleRestart}>
          Restart
      </button>      
    </div>
  );
}

export default TypingBar
