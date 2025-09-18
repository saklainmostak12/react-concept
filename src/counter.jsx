import { useState } from "react"


export default function Counter(){
    const [count, setcount]=useState(0)

    const btnhandeler= ()=>{
        
        const newcount=count+1;
        setcount(newcount)
    

}
      

    const CounterStyle={
        border:'2px solid brown'
    }
    return(
        <div style={CounterStyle}>
            <h1>count: {count}</h1>
            <button onClick={btnhandeler} >add to cart</button>
        </div>
    )
}