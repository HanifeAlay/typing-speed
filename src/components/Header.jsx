import React from 'react'
import '../style/Header.css'
import { useSelector } from 'react-redux'
import ResultBox from './ResultBox';

function Header() {

  // Reduxtan verileri çekmekle başlıyoruz 
  const { status, timeLeft, correctCount, wrongCount, keystrokes, currentIndex } = useSelector((state) => state.typing);  

  /*
    status -> oyunun durumu
      - "idle"     : oyun başlamadı
      - "running"  : oyun başladı (geri sayım çalışıyor)
      - "finished" : oyun bitti

    timeLeft -> kalan saniye (60'dan geriye sayıyor)

    correctCount / wrongCount -> doğru / yanlış kelime sayısı
    keystrokes -> kaç tuşa basıldı
    currentIndex -> kaçıncı kelimedeyiz (ilerleme göstergesi gibi )
  */

  // Kullanıcıya durum mesajı göstermek için küçük bir yardımcı değişken
  const statusText = status === "idle" ? "Başlamak için yazmaya başla" : status === "running" 
  ? "Devam et!"
  : "Süre bitti";

  // Header da renk etiketi
  const badgeClass = 
      status === "idle" 
      ? "badge badge--idle"
      : status === "running"
      ? "badge badge--running"
      : "badge badge--finished"; 

  return (
    <header className='header'>
      {/* başlık durm yazısı */}
      <div className='header__left'>
          <h1 className='header__title'>Typing Speed Test</h1>
          <p className='header__subtitle'>{statusText}</p>
      </div>

       {/* ORTA: sadece oyun bitince */}
      <div className="header__center">
        {status === "finished" ? <ResultBox variant="compact" /> : null}
      </div>

      {/* sağ taraf: süre küçük bilgiler */}
      <div className='header__right'>
        <span className={badgeClass}>{status.toUpperCase()}</span>

      {/* Kalan süre kartı */}
      <div className='stat'>
          <span className='stat__label'>Süre</span>
          <span className='stat__value'>{timeLeft}</span>
      </div>
      {/* Doğru sayısı */}
      <div className='stat'>
          <span className='stat__label'>Doğru</span>
          <span className='stat__value'>{correctCount}</span>
      </div>

      {/* Yanlış sayısı */}
      <div className='stat'>
          <span className='stat__label'>Yanlış</span>
          <span className='stat__value'>{wrongCount}</span>
      </div>

       {/* ilerleme */}
        <div className="stat">
          <span className="stat__label">Kelime</span>
          <span className="stat__value">{currentIndex}</span>
        </div>

        {/* Tuş sayısı */}
        <div className="stat stat--small">
          <span className="stat__label">Tuş</span>
          <span className="stat__value">{keystrokes}</span>
        </div>
     </div>
   </header>
  );
}

export default Header
