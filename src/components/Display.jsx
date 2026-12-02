import Bnuy from './Bnuy';
import styles from './Calculator.module.scss';
import Carrot from './Carrot';
import DisplayInput from './DisplayInput';
import { useRef } from 'react';

/**
 * function that makes the carrots oscillate slightly up and down to give the illusion of movement or floating. This is done by changing the top position of the carrots in a sinusoidal pattern over time.
 * it's called in setInterval in the Display component to continuously update the position of the carrots.
 * @param {*} refCarrotA 
 * @param {*} refCarrotB 
 * @param {*} refCarrotC 
 * @param {*} refCarrotD 
 * @param {*} refCarrotE 
 * @param {*} refCarrotF
 */
const oscillateCarrots = (refCarrotA, refCarrotB, refCarrotC, refCarrotD, refCarrotE, refCarrotF) => {
    refCarrotA.current.style.top = `${32 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotB.current.style.top = `${133 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotC.current.style.top = `${233 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotD.current.style.top = `${53 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotE.current.style.top = `${153 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotF.current.style.top = `${233 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotA.current.style.left = `${30 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotB.current.style.left = `${25 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotC.current.style.left = `${10 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotD.current.style.left = `${250 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotE.current.style.left = `${250 + 5 * Math.sin(Date.now() / 500)}px`;
    refCarrotF.current.style.left = `${250 + 5 * Math.sin(Date.now() / 500)}px`;

};
const Display = ()=>{
    setInterval(() => {
        oscillateCarrots(refCarrotA, refCarrotB, refCarrotC, refCarrotD, refCarrotE, refCarrotF);
    }, 100);
    const refCarrotA = useRef(null);
    const refCarrotB = useRef(null);
    const refCarrotC = useRef(null);
    const refCarrotD = useRef(null);
    const refCarrotE = useRef(null);
    const refCarrotF = useRef(null);
    return (
        <div className={styles.displayOuter}>
            <Bnuy />
            <div className={styles.displayInner +" d-flex flex-column justify-content-start py-2"}>
                <Carrot  ref={refCarrotA} top={32} left={30} />
                <Carrot  ref={refCarrotB} top={133} left={25} />
                <Carrot  ref={refCarrotC} top={233} left={10} />
                
                <Carrot  ref={refCarrotD} top={53} left={250} />
                <Carrot  ref={refCarrotE} top={153} left={250} />
                <Carrot  ref={refCarrotF} top={233} left={250} />

                <DisplayInput  />
            </div>
        </div>
    )
}
export default Display;