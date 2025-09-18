import { useState } from "react"

export default function Bdbatsman(){
    const linStyle={
        border:'2px solid red'
        
    }
    const [run,setrun]=useState(0)

    const single=()=>{
        const newrun=run+1;
        setrun(newrun);

    }
    const double=()=>{
        const newrun=run+2;
        setrun(newrun);

    }
    const four=()=>{
        const newrun=run+4;
        setrun(newrun);

    }
    const six=()=>{
        const newrun=run+6;
        setrun(newrun);

    }



    return(
        <div style={linStyle }>
            <h1>bangladesh</h1>
            <p>runs:{run} </p>
            <button onClick={single}> single</button>
            <button onClick={double}>double</button>
            <button onClick={four}>four</button>
            <button onClick={six}>six</button>
        </div>


    )
}