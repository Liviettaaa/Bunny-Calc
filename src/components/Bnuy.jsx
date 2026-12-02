import { useRef } from "react";
import BlinkEye from "../images/BlinkEye.svg";
import BnuyImage from "../images/Bnuy.svg";
import styles from './Calculator.module.scss';


const Bnuy = () => {
    const blinkRef = useRef("");
    setInterval(() => {
        const blink = blinkRef.current;
        if (blink) {
            blink.style.display = 'none';
            setTimeout(() => {
                blink.style.display = 'block';
            }, 300);
        }
    }, 1800);
  return (
    <div className={styles.bnuy}>
        <img className={styles.blinkEye} ref={blinkRef} src={BlinkEye} alt="Blink Eye" />
        <img className={styles.bnuyImage} src={BnuyImage} alt="Bnuy" />
    </div>
  );
};

export default Bnuy;