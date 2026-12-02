
import { Row, Col } from "react-bootstrap";

import KeypadButton from "./KeypadButton";

import { addCurrentInputValue, 
         resetInputValues,
         setCurrentInput,
         setCurrentInputValue,
         setCurrentOperator, 
         stateInput} from "../store/CalculatorSlice";
import { useDispatch, useSelector } from "react-redux";

import clickSoundPath from "../sounds/click.wav";

const calculateResult = (inputValueA, inputValueB, operator) => {
    const numA = parseFloat(inputValueA);
    const numB = parseFloat(inputValueB);
    switch (operator) {
        case '+':
            return (numA + numB).toString();
        case '-':
            return (numA - numB).toString();
        case '*':
            return (numA * numB).toString();
        case '/':
            return (numA / numB).toString();
        default:
            return inputValueA;
    }
};

const Keypad =()=>{
    const dispatch = useDispatch();
    const currentInput = useSelector((state) => state.calculator.currentInput);
    const currentOperator = useSelector((state) => state.calculator.currentOperator);
    const inputValues = useSelector((state) => state.calculator.inputValues);

    const audioClick = new Audio(clickSoundPath);

    const handleNumberClick = (value) => {
        audioClick.play();
        dispatch(addCurrentInputValue(value));
    };
    const handleOperatorClick = (value) => {
        audioClick.play();
    if (currentInput === stateInput.inputValueB && value === currentOperator) {
            const result = calculateResult(
                inputValues.inputValueA,
                inputValues.inputValueB,
                currentOperator
            );
            dispatch(setCurrentInputValue('0'));
            dispatch(setCurrentInput(stateInput.inputValueA));
            dispatch(setCurrentInputValue(result));
            return;
        }
        dispatch(setCurrentInput(stateInput.inputValueB));
        dispatch(setCurrentOperator(value));
    };
    const handleEqualsClick = () => {
        audioClick.play();
        const result = calculateResult(
            inputValues.inputValueA,
            inputValues.inputValueB,
            currentOperator
        );
        dispatch(setCurrentInput(stateInput.inputValueA));
        dispatch(setCurrentInputValue(result));
    };

    const handleClearClick = () => {
        dispatch(setCurrentInput(stateInput.inputValueA));
        dispatch(resetInputValues());
        dispatch(setCurrentOperator(''));
    };

    const handleDecimalClick = () => {
        const currentValue = inputValues[currentInput];
        if (!currentValue.includes('.')) {
            dispatch(addCurrentInputValue('.'));
        }
    };

    return (
        <Row className="d-flex flex-column gap-1">
            <Col className="d-flex flex-row justify-content-center gap-1">
                <KeypadButton value="1" onClick={handleNumberClick}/>
                <KeypadButton value="2" onClick={handleNumberClick}/> 
                <KeypadButton value="3" onClick={handleNumberClick}/>
                <KeypadButton value="+" onClick={handleOperatorClick}/>

            </Col>
            <Col className="d-flex flex-row justify-content-center gap-1">
                <KeypadButton value="4" onClick={handleNumberClick}/>
                <KeypadButton value="5" onClick={handleNumberClick}/>
                <KeypadButton value="6" onClick={handleNumberClick}/>
                <KeypadButton value="-" onClick={handleOperatorClick}/>
            </Col>
            <Col className="d-flex flex-row justify-content-center gap-1">

                <KeypadButton value="7" onClick={handleNumberClick}/>
                <KeypadButton value="8" onClick={handleNumberClick}/>
                <KeypadButton value="9" onClick={handleNumberClick}/>
                <KeypadButton value="/" onClick={handleOperatorClick}/>
            </Col>
            <Col className="d-flex flex-row justify-content-center gap-1">

                <KeypadButton value="0" onClick={handleNumberClick}/>
                <KeypadButton value="." onClick={handleDecimalClick}/>
                <KeypadButton value="C" onClick={handleClearClick}/>
                <KeypadButton value="*" onClick={handleOperatorClick}/>
            </Col>
            <Col lg={12} className="d-flex flex-row justify-content-center gap-1">
                <KeypadButton value="=" onClick={handleEqualsClick}/>
            </Col> 
        </Row>
    )
}
export default Keypad;