export const Card = ({title , count,id}) => {

    return (
        <div className={`max-w-70 py-7 px-4 w-full border text-white rounded-2xl border-secondary bg-primary`}>
            <h1 className={`text-xl`}>{title}</h1>
            <div className="flex gap-3 items-center">
                <span className="text-xl font-black ">{count}</span>
                <span className="text-[15px]">{id == 4 ? "Price": "Seats"}</span>
            </div>
        </div>
  )
}

