import { createAsyncThunk, createSlice , current } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getDataFromServer } from "../services/getDataFromServer";
import { filterStage } from "../core/filterStage";



const initialState = {
    stage: {
        a: [],
        b: [],
        c: [],
        d: []
    },
    selectedSeats: 0,
    AwaitingPayment: 0,
    ReservedSeats: 0,
    allSteatData: [],
    totalPaymentsReceived : 0,
    loading: false,
    error: null
};


export const fetchSeats = createAsyncThunk(
    "Seats/data",
    async () => {
        const res = await getDataFromServer();
        return res;
    }
);


const SeatsSlice = createSlice({
    name: "Concert/data",
    initialState,
    reducers: {
        changeState: (state, action) => {
                const { current_Section , current_Number, current_State } = action.payload;
                const seats = current(state.stage[current_Section.toLowerCase()]);
                const seat = seats.find(
                    item => item.number == current_Number
                );
                if (!seat) return;
                const draftSeat = state.stage[current_Section.toLowerCase()].find(
                    item => item.number == current_Number
                );
                if(current_State == "unselected"){
                    draftSeat.state = "selected";
                    state.selectedSeats += 1;
                    toast.success(`Seat ${current_Number} has been selected successfully!`);
                    
                }
                else if(current_State == "selected"){
                    draftSeat.state = "awaiting_payment"
                    state.selectedSeats -= 1;
                    state.AwaitingPayment += 1;
                    toast.success(`Seat ${current_Number} is now awaiting payment.`);
                }
                else if(current_State == "awaiting_payment"){
                    draftSeat.state = "reserved"
                    state.AwaitingPayment -= 1;
                    state.ReservedSeats += 1
                    state.totalPaymentsReceived += draftSeat.price
                    toast.success(`Seat ${current_Number} is already reserved!`);
                }
                else{
                    alert("this seats is reserved")
                }
            



        }

    },
    extraReducers: (builder) => {
        builder.addCase(fetchSeats.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchSeats.fulfilled, (state, action) => {
            state.loading = false;
            state.allSteatData = action.payload;
            state.stage = filterStage(action.payload);
            // state.selectedSeats = CalculateCount()
        });
        builder.addCase(fetchSeats.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });

    }
});

export const {changeState} = SeatsSlice.actions
export default SeatsSlice.reducer;