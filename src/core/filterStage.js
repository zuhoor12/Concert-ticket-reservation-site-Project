export function filterStage(data){

    const a = []
    const b = []
    const c = []
    const d = []
    data?.map((m)=>{
        
        switch(m.section){
            case "A":
                a.push(m)
                break
            case "B":
                b.push(m)
                break
            case "C":
                c.push(m)
                break
            case "D":
                d.push(m)
                break
            default:
                console.log("not")
            
        }
    })
    

    return {
        a:a,
        b:b,
        c:c,
        d:d

    }
}