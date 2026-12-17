import { configureStore } from "@reduxjs/toolkit";
import Reducer from './redux/ConcertDataSlice'

const store = configureStore({
    reducer : {
        Seats : Reducer
    }
})
export {store}