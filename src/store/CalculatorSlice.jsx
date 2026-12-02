import { createSlice } from '@reduxjs/toolkit';

export const stateInput= {
  inputValueA: 'inputValueA',
  inputValueB: 'inputValueB'
};

const CalculatorSlice = createSlice ({
  name: 'calculator',
  initialState: {
    inputValues: {
        inputValueA : '0',
        inputValueB : '0'
    },
    currentOperator: '',
    currentInput:   stateInput.inputValueA,
  },
  reducers: {
    setCurrentInputValue: (state, action) => {
      state.inputValues[state.currentInput] = action.payload;
    },
    addCurrentInputValue: (state, action) => {
      if (state.inputValues[state.currentInput] === '0') {
        state.inputValues[state.currentInput] = action.payload;
      } else {
        state.inputValues[state.currentInput] += action.payload;
      }
    },
    resetInputValues: (state) => {
      state.inputValues.inputValueA = '0';
      state.inputValues.inputValueB = '0';
    },
    setCurrentInput: (state, action) => {
      state.currentInput = action.payload;
    }, 
    setCurrentOperator: (state, action) => {
      state.currentOperator = action.payload;
    },

  },
});

export const {
            setCurrentInputValue,
            addCurrentInputValue,
            resetInputValues,
            setCurrentInput,
            setCurrentOperator,
            } = CalculatorSlice.actions;

export const calculatorReducer = CalculatorSlice.reducer;