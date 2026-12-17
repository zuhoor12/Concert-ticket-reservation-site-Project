import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {Card} from '../component/Card'
import { fetchSeats } from "./../redux/ConcertDataSlice";
import { Headers } from '../component/Headers'
import ConcertSeat from "../component/ConcertSeat";

const ConcertPage = () => {
    const dispatch = useDispatch();
    const { stage, loading, error,selectedSeats,AwaitingPayment,ReservedSeats ,totalPaymentsReceived } = useSelector(
        (state) => state.Seats
    );

    useEffect(() => {
        dispatch(fetchSeats());
    }, [dispatch]);

    if(loading){
        return <h1>Loading...!</h1>
    }
    if(error){
        return <h1>Error</h1>
    }

    return (
        <div className="bg-primary w-screen min-h-screen ">
            <Headers />
            <div className="max-w-300 m-auto  ">
                <div className=" flex items-center justify-between">
                    {[
                        {id:1,title:"Reserved Seats",count:ReservedSeats},
                        {id:2,title:"Awaiting Payment", count:AwaitingPayment},
                        {id:3,title:"Selected Seats", count:selectedSeats},
                        {id:4 ,title:"Total Payment Received" , count : totalPaymentsReceived}
                    ].map((m)=> <Card title={m.title}  count = {m.count} id={m.id} key={m.id}/>)}
                </div>
                <div className="flex py-6 gap-6">
                    {[
                        {title:"Available", color:"secondary"},
                        {title:"Selected",color:"green"},
                        {title:"Awaiting Payment" , color:"yellow"},
                        {title:"Reserved / Paid" , color:"red"}    
                    ].map((m)=>(
                        <div className="flex text-white items-center gap-1.5">
                            <span className={`w-3.5 h-3.5  rounded  bg-${m.color}` }></span>
                            <h3 className="text-[14px] ">{m.title}</h3>
                        </div>
                    ))}
                        

                </div>

                <div className="grid grid-cols-3   gap-5 justify-center ">
                    <div className="flex items-center  flex-col gap-5 bg-secondary/50 border border-green/20 p-4 rounded-2xl ">
                        <span className="text-white  uppercase font-bold">left secttion</span>
                        <div className="grid grid-cols-5  w-full  flex-col gap-4">
                            {stage?.b.map((m)=>{
                            return (
                                <ConcertSeat data={m} key={m.id} />
                            )
                        })}
                        </div>
                    </div>
                    <div className="flex items-center  flex-col gap-5 bg-secondary/50 border border-green/20 p-4 rounded-2xl ">
                        <span className="text-white uppercase font-bold ">center section</span>
                        <div className="grid grid-cols-6  w-full  flex-col gap-4">
                            {stage?.a.map((m)=>{
                            return (
                                <ConcertSeat data={m} key={m.id}/>
                            )
                        })}
                        </div>
                    </div>
                    <div className="flex items-center  flex-col gap-5 bg-secondary/50 border border-green/20 p-4 rounded-2xl ">
                        <span className="text-white  uppercase font-bold">right section<section></section></span>
                        <div className="grid grid-cols-5  w-full  flex-col gap-4">
                            {stage?.c.map((m)=>{
                            return (
                                <ConcertSeat data={m} key={m.id}/>
                            )
                        })}
                        </div>
                    </div>
                    <div className="flex items-center  flex-col gap-5 bg-secondary/50 border border-green/20 p-4 rounded-2xl ">
                        <span className="text-white  uppercase font-bold">back row</span>
                        <div className="grid grid-cols-5  w-full  flex-col gap-4">
                            {stage?.d.map((m)=>{
                            return (
                                <ConcertSeat data={m} />
                            )
                        })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConcertPage