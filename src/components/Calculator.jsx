import Display from './Display';
import Keypad from './Keypad';
import styles from './Calculator.module.scss';
import { useEffect, useRef, useState } from 'react';

import music from '../sounds/music2.wav';
import { TitleBar } from './Titlebar';

const Calculator = () => {
  const audioRef = useRef(null);
  const [showCredits, setShowCredits] = useState(false);
  useEffect(() => {
    const audio = new Audio(music);
    audio.loop = true;
    audioRef.current = audio;

    audio.play().catch((err) => {
      console.error("Playback failed:", err);
    });

    // Clean up when component unmounts
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return (
    <>
      <div className={styles.calculatorWindowOuter}>
        {showCredits ? (
          <div className={styles.creditsOverlay}>
            <div className={styles.creditsContent}>
              <h2>Credits</h2>
              <p className={styles.titleCreditsAuthor}>Font:</p><p> Public Pixel by GGBotNet (itch.io user) (CC0)</p>
              <p className={styles.titleCreditsAuthor}>Music:</p><p>Music by: ChillMindscapes (itch.io user) (CC0)</p>
              <p className={styles.titleCreditsAuthor}>Pixel-Art:</p><p>Pixel-Art by:  me</p>
              <p>Further credits and licenses can be found in credits.txt</p>
              <button onClick={() => setShowCredits(false)}>Close</button>
            </div>
          </div>
        ) 
        :
        <>
          <TitleBar />
          <Display/>
          <Keypad/>

          <button className={styles.creditsButton} onClick={() => setShowCredits(true)}>
            Credits
          </button>
        </>
        }
      </div>
    </>
  );
};

export default Calculator;