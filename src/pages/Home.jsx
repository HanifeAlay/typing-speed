import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { tick, restartGame } from '../redux/typingSlice';
import Header from '../components/Header';
import WordBoard from '../components/WordBoard';
import TypingBar from '../components/TypingBar';

 
function Home() {
  const dispatch = useDispatch();

  // Redux Statler
  const { status } = useSelector (( state ) => state.typing);

  // oyun başlayınca
  useEffect (() => {
    if (status !== "running")
      return;

    const timer = setInterval(() => {
      dispatch(tick());
    }, 1000);
    return () => clearInterval(timer);
  }, [status, dispatch]);

  return (
    <div className='container'>
      <Header/>

      <WordBoard/>

      <TypingBar/>

      
    </div>
  );
}

export default Home
