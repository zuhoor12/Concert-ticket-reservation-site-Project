export const Headers = ()=>{
    return(
            <header className="max-w-300   m-auto h-25 flex items-center justify-between text-white">
                <div className="flex gap-3 items-center">
                    <svg fill="none" height="38" viewBox="0 0 40 48" width="40" xmlns="http://www.w3.org/2000/svg"><g fill="#2563eb"><path d="m32 26c0 5.5228-4.4772 10-10 10s-10-4.4772-10-10h-8c0 9.9411 8.0589 18 18 18s18-8.0589 18-18-8.0589-18-18-18v8c5.5228 0 10 4.4772 10 10z"/><path d="m10 4c0 5.52285-4.47715 10-10 10v8c9.94113 0 18-8.0589 18-18z" opacity=".5"/></g></svg>
                    <div className="">
                        <h1 className="text-xl md:text-2xl font-black">Cinema Seat Booking System</h1>
                        <span className="text-[10px] md:text-[14px]">Manage seat selection, payment, and reservations</span>
                    </div>
                </div>
                <span className="text-2xl font-black hidden md:block">darsman</span>
            </header>
    )
}