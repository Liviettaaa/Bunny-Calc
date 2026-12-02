import { useSelector } from 'react-redux';
import styles from './Calculator.module.scss';
import { stateInput } from '../store/CalculatorSlice';

const DisplayInput = () => {
  const inputValues = useSelector((state) => state.calculator.inputValues);
  const currentOperator = useSelector((state) => state.calculator.currentOperator);
  const currentInputValue = useSelector((state) => state.calculator.currentInput);

  const getOperatorInput = () => {
      if (currentOperator) {
        return <input maxLength={8} type="text" className={styles.displayInput+" fs-6 m-2"} value={currentOperator} readOnly />;
      }
      
      return null;
  };

  const getInputValue = () => {
                    if (currentInputValue === stateInput.inputValueA) {
                      return (
                            <input maxLength={8} type="text" className={styles.displayInput} value={inputValues.inputValueA} readOnly />    
                      );
                    }
                    if (currentInputValue === stateInput.inputValueB && inputValues.inputValueB !== '0') {
                      return (
                            <input maxLength={8} type="text" className={styles.displayInput} value={inputValues.inputValueB} readOnly /> 
                      );
                    }
                    return null;
  };
  return (
      <div className={`${styles.displayInputBox} align-self-stretch`}>
          {getInputValue()}
          {getOperatorInput()}
      </div>
  );
}


export default DisplayInput;