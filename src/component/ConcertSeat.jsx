import { useDispatch } from "react-redux";

import { changeState } from '../redux/ConcertDataSlice'
const ConcertSeat = ({data}) => {
    const dispatch  = useDispatch()
    const StateHandler = (handler)=>{
        const current_State = handler.currentTarget.dataset.seatState ;
        const current_Number = handler.currentTarget.dataset.number ;
        const current_Section = handler.currentTarget.dataset.section;
        dispatch(changeState({
            current_State: current_State,
            current_Number : current_Number,
            current_Section : current_Section
        }))
    }
    return (
        <div 
            className={` hover:bg-withoutHover hover:scale-125 transition-all cursor-pointer hover:font-black duration-200 text-white border border-withoutHover w-12 h-12  overflow-hidden rounded-xl `}
            onClick={StateHandler}
            data-number = {data.number}
            data-seat-state = {data.state}
            data-section = {data.section}
            >
            <div className={` ${data.state === "unselected" && 'bg-secondary' } ${data.state === "selected" && "bg-green"} ${data.state === "awaiting_payment" && "bg-yellow"} ${data.state === "reserved" && "bg-red"} w-full m-auto flex items-center justify-center h-[85%] rounded-xl border border-white/10 `}>
                {data.number}
            </div>
        </div>
  )
}

export default ConcertSeat