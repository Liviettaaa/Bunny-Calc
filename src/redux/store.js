//this is a redux store
import { configureStore } from '@reduxjs/toolkit'
import { calculatorReducer } from '../store/CalculatorSlice'

const  store = configureStore({
    reducer: {
                calculator: calculatorReducer
            }
})
export default store